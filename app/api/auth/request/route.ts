// /app/api/auth/request/route.ts
import { NextResponse, NextRequest } from "next/server";
import nodemailer from "nodemailer";
import crypto from "crypto";
import bcrypt from "bcrypt";
import User from "@/models/User";
import MagicToken from "@/models/MagicToken";
import { Connection } from "@/lib/db/connection";
import { z } from "zod";
import Redis from "ioredis";
import { RateLimiterRedis } from "rate-limiter-flexible";

// --- Rate Limiting (Redis) ---
const redisClient = new Redis(process.env.REDIS_URL || "redis://localhost:6379");

const ipRateLimiter = new RateLimiterRedis({
  storeClient: redisClient,
  keyPrefix: "rate_limit_ip",
  points: 5, // 5 requests
  duration: 10 * 60, // per 10 minutes
});

const emailRateLimiter = new RateLimiterRedis({
  storeClient: redisClient,
  keyPrefix: "rate_limit_email",
  points: 3, // 3 requests
  duration: 60 * 60, // per 1 hour
});
// --- End Rate Limiting ---

// Zod schema for input validation
const requestSchema = z.object({
  email: z.string().email("Invalid email address"),
  username: z.string().optional(),
  isSignUp: z.boolean(),
  rememberMe: z.boolean().optional(),
  recaptchaToken: z.string().min(1, "reCAPTCHA token is required"),
});

// Helper to generate a secure random token
const generateToken = () => crypto.randomBytes(32).toString("hex");

export async function POST(req: NextRequest) {
  const ip = req.ip ?? req.headers.get("x-forwarded-for") ?? "127.0.0.1";

  try {
    // 1. Apply IP Rate Limiting
    await ipRateLimiter.consume(ip);

    const body = await req.json();

    // 2. Validate input
    const validation = requestSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { error: "Invalid input", details: validation.error.flatten() },
        { status: 400 }
      );
    }

    const { email, username, isSignUp, recaptchaToken, rememberMe } = validation.data;
    const lowercasedEmail = email.toLowerCase().trim();

    // 3. Apply Email Rate Limiting
    await emailRateLimiter.consume(lowercasedEmail);

    // 4. Verify reCAPTCHA
    const recaptchaResponse = await fetch(
      "https://www.google.com/recaptcha/api/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          secret: process.env.RECAPTCHA_SECRET_KEY!,
          response: recaptchaToken,
        }),
      }
    );

    const recaptchaData = await recaptchaResponse.json();
    if (!recaptchaData.success || recaptchaData.score < 0.5) {
      return NextResponse.json({ error: "reCAPTCHA verification failed" }, { status: 400 });
    }

    await Connection();

    const trimmedUsername = username?.trim();

    // 5. Handle Signup
    if (isSignUp) {
      if (!trimmedUsername) {
        return NextResponse.json({ error: "Username is required for signup" }, { status: 400 });
      }

      const existingUser = await User.findOne({
        $or: [{ email: lowercasedEmail }, { username: trimmedUsername }],
      });

      if (existingUser) {
        let errorMessage = "User already exists.";
        if (existingUser.email === lowercasedEmail) {
          errorMessage = "A user with this email already exists.";
        } else {
          errorMessage = "A user with this username already exists.";
        }
        return NextResponse.json({ error: errorMessage }, { status: 409 });
      }
    } else {
      // For login, check if user exists. If not, don't send a link.
      const user = await User.findOne({ email: lowercasedEmail });
      if (!user) {
        return NextResponse.json({ ok: true });
      }
    }

    // 6. Generate and store one-time token
    const token = generateToken();
    const tokenHash = await bcrypt.hash(token, 10);
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000);

    await MagicToken.create({
      email: lowercasedEmail,
      username: trimmedUsername,
      tokenHash,
      type: isSignUp ? "signup" : "login",
      rememberMe: rememberMe || false,
      expiresAt,
    });

    // 7. Send Email
    const magicUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/api/auth/verify?token=${token}`;

    const transporter = nodemailer.createTransport({
        host: process.env.EMAIL_SERVER_HOST!,
        port: Number(process.env.EMAIL_SERVER_PORT! || 587),
        secure: Number(process.env.EMAIL_SERVER_PORT) === 465,
        auth: {
            user: process.env.EMAIL_SERVER_USER!,
            pass: process.env.EMAIL_SERVER_PASSWORD!,
        },
    });

    await transporter.sendMail({
        from: process.env.EMAIL_FROM!,
        to: email,
        subject: isSignUp ? "Complete Your Signup" : "Sign In to Your Account",
        html: `<p>Click the link to ${isSignUp ? "complete your signup" : "sign in"}. This link expires in 15 minutes.</p><p><a href="${magicUrl}">Click here</a></p>`,
    });

    return NextResponse.json({ ok: true });
  } catch (err: any) {
    if (err instanceof Error && err.name === 'RateLimiterRes') {
        return NextResponse.json({ error: "Too many requests." }, { status: 429 });
    }
    console.error("Auth request error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
