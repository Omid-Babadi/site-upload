import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import User from "@/models/User";
import MagicToken from "@/models/MagicToken";
import { Connection } from "@/lib/db/connection";
import crypto from "crypto";
import { rateLimiterIp, rateLimiterEmail } from "@/lib/rate-limiter";

export async function POST(req: Request) {
  const ip = (req.headers.get("x-forwarded-for") ?? "127.0.0.1").split(",")[0];

  try {
    const body = await req.json();
    const { email, username, isSignUp, recaptchaToken } = body;

    try {
        await Promise.all([
            rateLimiterIp.consume(ip),
            rateLimiterEmail.consume(email),
        ]);
    } catch (err) {
        return NextResponse.json({ error: "Too many requests" }, { status: 429 });
    }

    // Validate required fields
    if (!email || !recaptchaToken) {
      return NextResponse.json(
        { error: "Email and reCAPTCHA verification required" },
        { status: 400 }
      );
    }

    // For signup, username is required
    if (isSignUp && !username) {
      return NextResponse.json(
        { error: "Username is required for signup" },
        { status: 400 }
      );
    }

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

    const user = await User.findOne({ email: email.toLowerCase().trim() });

    if (isSignUp) {
        const existingUser = await User.findOne({
            $or: [
              { email: email.toLowerCase().trim() },
              { username: username.trim() }
            ]
          });

          if (existingUser) {
            const errors = [];

            if (existingUser.email === email.toLowerCase().trim()) {
              errors.push("email");
            }

            if (existingUser.username === username.trim()) {
              errors.push("username");
            }

            let errorMessage = "";
            if (errors.length === 2) {
              errorMessage = "A user with this username and email already exists";
            } else if (errors.includes("email")) {
              errorMessage = "A user with this email already exists";
            } else if (errors.includes("username")) {
              errorMessage = "A user with this username already exists";
            }

            return NextResponse.json(
              {
                error: errorMessage,
                existingFields: errors
              },
              { status: 409 }
            );
          }
    } else {
        if (!user) {
            // To prevent account enumeration, return a generic success response
            // even if the user doesn't exist.
            return NextResponse.json({ ok: true });
        }
    }

    // Generate a secure, random token and its SHA-256 hash
    const token = crypto.randomBytes(32).toString("hex");
    const tokenHash = crypto.createHash("sha256").update(token).digest("hex");

    // Set token expiration to 10 minutes from now
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

    // Create a new magic token document
    await MagicToken.create({
      userId: user?._id, // This can be null for signups
      tokenHash,
      expiresAt,
      // Store email and username for signups where user doesn't exist yet
      ...(isSignUp && { email: email.toLowerCase().trim(), username: username.trim() }),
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
      subject: isSignUp ? "Your account verification link" : "Your sign-in link",
      html: `
        <p>${isSignUp ? "Click to verify your account" : "Click to sign in"} — this link expires in 10 minutes.</p>
        <p><a href="${magicUrl}">${isSignUp ? "Verify your account" : "Sign in to your account"}</a></p>
      `,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Magic link request error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
