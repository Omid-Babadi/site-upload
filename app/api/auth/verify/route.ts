// app/api/auth/verify/route.ts
import { NextResponse } from "next/server";
import { SignJWT } from "jose";
import { cookies } from "next/headers";
import User from "@/models/User";
import MagicToken from "@/models/MagicToken";
import { Connection } from "@/lib/db/connection";
import crypto from "crypto";

export async function GET(req: Request) {
  try {
    await Connection();

    const url = new URL(req.url);
    const token = url.searchParams.get("token");
    if (!token) {
      return NextResponse.redirect(new URL("/login?error=missing-token", req.url));
    }

    const tokenHash = crypto.createHash("sha256").update(token).digest("hex");
    
    const magicToken = await MagicToken.findOne({
        tokenHash,
        expiresAt: { $gt: new Date() },
        used: false,
    });

    if (!magicToken) {
        return NextResponse.redirect(new URL("/login?error=invalid-link", req.url));
    }

    // Mark the token as used to prevent replay attacks
    magicToken.used = true;
    await magicToken.save();

    let user;
    // If the magic token has a userId, it's a login
    if (magicToken.userId) {
        user = await User.findById(magicToken.userId);
    } else if (magicToken.email) {
        // If there's an email, it's a signup
        user = await User.create({
            email: magicToken.email,
            userName: magicToken.username || magicToken.email.split("@")[0],
            role: "user",
            onboardingCompleted: false,
        });
    }

    if (!user) {
      return NextResponse.redirect(new URL("/login?error=user-not-found", req.url));
    }

    const sessionToken = await new SignJWT({
      id: user._id.toString(),
      role: user.role,
      onboardingCompleted: user.onboardingCompleted,
      sessionVersion: user.sessionVersion || 0,
    })
      .setProtectedHeader({ alg: "HS256" })
      .setExpirationTime("7d")
      .sign(new TextEncoder().encode(process.env.JWT_SESSION_SECRET!));

    const cookiesStore = await cookies();
    cookiesStore.set({
      name: "auth_token",
      value: sessionToken,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    if (!user.onboardingCompleted) {
      return NextResponse.redirect(new URL("/onboarding", req.url));
    } else {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }
  } catch (err) {
    console.error("Verify error:", err);
    return NextResponse.redirect(new URL("/login?error=invalid-link", req.url));
  }
}
