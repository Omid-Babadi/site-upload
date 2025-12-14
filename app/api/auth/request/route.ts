import { NextResponse } from "next/server";
import { SignJWT } from "jose";
import nodemailer from "nodemailer";
import User from "@/models/User";
import { Connection } from "@/lib/db/connection";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, username, isSignUp, recaptchaToken } = body;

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

    // Check if reCAPTCHA verification succeeded
    if (!recaptchaData.success || recaptchaData.score < 0.5) {
      console.error("reCAPTCHA verification failed:", recaptchaData);
      return NextResponse.json(
        { error: "reCAPTCHA verification failed" },
        { status: 400 }
      );
    }

    await Connection();

    // For signup, check if user already exists
    if (isSignUp) {
      const existingUser = await User.findOne({
        $or: [
          { email: email.toLowerCase().trim() },
          { username: username.trim() }
        ]
      });

      if (existingUser) {
        // Check which field(s) already exist
        const errors = [];
        
        if (existingUser.email === email.toLowerCase().trim()) {
          errors.push("email");
        }
        
        if (existingUser.username === username.trim()) {
          errors.push("username");
        }

        // Return specific error message
        let errorMessage = "";
        if (errors.length === 2) {
          errorMessage = "یک کاربر با این نام کاربری و ایمیل از قبل وجود دارد";
        } else if (errors.includes("email")) {
          errorMessage = "یک کاربر با این ایمیل از قبل وجود دارد";
        } else if (errors.includes("username")) {
          errorMessage = "یک کاربر با این نام کاربری از قبل وجود دارد";
        }

        return NextResponse.json(
          { 
            error: errorMessage,
            existingFields: errors 
          },
          { status: 409 } // 409 Conflict is appropriate for duplicate resources
        );
      }
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() });

    if (isSignUp && !user) {
      const newUser = new User({
        email: email.toLowerCase().trim(),
        userName: username.trim(),
      });
      await newUser.save();
    }

    const magicToken = await new SignJWT({
      email,
      userId: user?._id || (isSignUp ? "new_user" : null),
      newUser: !user,
    })
      .setProtectedHeader({ alg: "HS256" })
      .setExpirationTime("10m")
      .sign(new TextEncoder().encode(process.env.MAGIC_LINK_SECRET!));

    const magicUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/api/auth/verify?token=${encodeURIComponent(
      magicToken
    )}`;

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

    // Return generic response (avoid revealing whether account exists for login)
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Magic link request error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}