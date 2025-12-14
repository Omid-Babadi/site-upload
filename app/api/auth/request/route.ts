import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import User from "@/models/User";
import MagicLink from "@/models/MagicLink";
import { Connection } from "@/lib/db/connection";
import crypto from "crypto";
import bcrypt from "bcrypt";
import { z } from "zod";
import { rateLimiterMinute, rateLimiterHour } from "@/lib/rate-limiter";

const requestSchema = z.object({
  email: z.string().email(),
  username: z.string().optional(),
  isSignUp: z.boolean(),
  recaptchaToken: z.string(),
}).refine(data => !data.isSignUp || (data.isSignUp && data.username), {
    message: "Username is required for signup",
    path: ["username"],
});

export async function POST(req: Request) {
  try {
    const ip = req.headers.get("x-forwarded-for") ?? "127.0.0.1";
    const body = await req.json();
    const parsed = requestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.errors }, { status: 400 });
    }

    const { email, username, isSignUp, recaptchaToken } = parsed.data;

    await Promise.all([
      rateLimiterMinute.consume(ip),
      rateLimiterHour.consume(ip),
      rateLimiterMinute.consume(email),
      rateLimiterHour.consume(email),
    ]);

    // Verify reCAPTCHA token
    const recaptchaResponse = await fetch(
      "https://www.google.com/recaptcha/api/siteverify",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
          secret: process.env.RECAPTCHA_SECRET_KEY!,
          response: recaptchaToken,
        }),
      }
    );

    const recaptchaData = await recaptchaResponse.json();

    if (!recaptchaData.success || recaptchaData.score < 0.5) {
      console.error("reCAPTCHA verification failed:", recaptchaData);
      return NextResponse.json(
        { error: "reCAPTCHA verification failed" },
        { status: 400 }
      );
    }

    await Connection();

    const normalizedEmail = email.toLowerCase().trim();
    const trimmedUsername = username?.trim();

    if (isSignUp) {
      const existingUser = await User.findOne({
        $or: [{ email: normalizedEmail }, { username: trimmedUsername }],
      });

      if (existingUser) {
        let error = "User already exists";
        if (existingUser.email === normalizedEmail) {
          error = "A user with this email already exists.";
        } else if (existingUser.username === trimmedUsername) {
          error = "A user with this username already exists.";
        }
        return NextResponse.json({ error }, { status: 409 });
      }
    } else {
      const user = await User.findOne({ email: normalizedEmail });
      if (!user) {
        return NextResponse.json({
          error: "No account found with this email. Please sign up first.",
        });
      }
    }

    // Generate a secure, random token
    const token = crypto.randomBytes(32).toString("hex");
    const tokenHash = await bcrypt.hash(token, 10);

    // Set an expiration time for the magic link (e.g., 15 minutes)
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000);

    // Create a new magic link document
    await MagicLink.create({
      email: normalizedEmail,
      username: isSignUp ? trimmedUsername : undefined,
      tokenHash,
      expiresAt,
    });

    const magicUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/api/auth/verify?token=${token}`;

    // --- Send Email (nodemailer) ---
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
      subject: isSignUp
        ? "Your account verification link"
        : "Your sign-in link",
      html: `
        <p>${
          isSignUp ? "Click to verify your account" : "Click to sign in"
        } — this link expires in 15 minutes.</p>
        <p><a href="${magicUrl}">${
        isSignUp ? "Verify your account" : "Sign in to your account"
      }</a></p>
      `,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Magic link request error:", err);
    if (err instanceof z.ZodError) {
        return NextResponse.json({ error: err.errors }, { status: 400 });
    }
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}