// app/api/auth/request/route.ts
import { NextResponse } from "next/server";
import { SignJWT } from "jose";
import nodemailer from "nodemailer";
import User from "@/models/User";
import { Connection } from "@/lib/db/connection";

export async function POST(req: Request) {
  try {
    await Connection();

    const body = await req.json();
    const email = (body.email || "").toLowerCase().trim();
    if (!email) {
      return NextResponse.json({ error: "Email required" }, { status: 400 });
    }

    const user = await User.findOne({ email });

    // Create magic-link JWT (short lived)
    const magicToken = await new SignJWT({
      email,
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
      secure: Number(process.env.EMAIL_SERVER_PORT) === 465, // true for 465
      auth: {
        user: process.env.EMAIL_SERVER_USER!,
        pass: process.env.EMAIL_SERVER_PASSWORD!,
      },
    });

    await transporter.sendMail({
      from: process.env.EMAIL_FROM!,
      to: email,
      subject: "Your sign-in link",
      html: `
        <p>Click to sign in — this link expires in 10 minutes.</p>
        <p><a href="${magicUrl}">Sign in to your account</a></p>
      `,
    });

    // Return generic response (avoid revealing whether account exists)
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Magic link request error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
