// app/api/auth/verify/route.ts
import { NextResponse } from "next/server";
import { SignJWT } from "jose";
import { cookies } from "next/headers";
import bcrypt from "bcrypt";
import User from "@/models/User";
import MagicToken from "@/models/MagicToken";
import { Connection } from "@/lib/db/connection";

// Helper to find a valid token
const findValidToken = async (token: string) => {
  const tokens = await MagicToken.find({
    expiresAt: { $gt: new Date() },
    usedAt: null,
  }).sort({ createdAt: -1 });

  for (const record of tokens) {
    if (await bcrypt.compare(token, record.tokenHash)) {
      return record;
    }
  }
  return null;
};

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const token = url.searchParams.get("token");

    if (!token) {
      return NextResponse.redirect(new URL("/login?error=missing-token", req.url));
    }

    await Connection();

    // 1. Find and validate the token
    const magicToken = await findValidToken(token);
    
    if (!magicToken) {
      return NextResponse.redirect(new URL("/login?error=invalid-link", req.url));
    }

    // 2. Mark token as used to prevent reuse
    magicToken.usedAt = new Date();
    await magicToken.save();
    
    let user;
    const { email, username, type } = magicToken;

    // 3. Handle user creation or retrieval
    if (type === "signup") {
      // Create new user if it's a signup token
      user = await User.create({
        email,
        username: username || email.split("@")[0], // Fallback to email prefix
        role: "user",
        onboardingCompleted: false, // New users must go through onboarding
        sessionVersion: 1, // Initialize session version
      });
    } else {
      // For login, find the existing user
      user = await User.findOne({ email });
      if (!user) {
        // This case should be rare, but handle it
        return NextResponse.redirect(new URL("/login?error=user-not-found", req.url));
      }
    }

    // 4. Create secure session
    const sessionDuration = magicToken.rememberMe ? "30d" : "7d";
    const maxAge = magicToken.rememberMe ? 30 * 24 * 60 * 60 : 7 * 24 * 60 * 60;

    const sessionToken = await new SignJWT({
      id: user._id.toString(),
      role: user.role,
      onboardingCompleted: user.onboardingCompleted,
      sessionVersion: user.sessionVersion || 1, // Include session version
    })
      .setProtectedHeader({ alg: "HS256" })
      .setExpirationTime(sessionDuration)
      .sign(new TextEncoder().encode(process.env.JWT_SESSION_SECRET!));

    // 5. Set secure cookie
    cookies().set({
      name: "auth_token",
      value: sessionToken,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict", // Changed from "lax" to "strict"
      path: "/",
      maxAge: maxAge,
    });

    // 6. Redirect user
    if (!user.onboardingCompleted) {
      return NextResponse.redirect(new URL("/onboarding", req.url));
    }

    return NextResponse.redirect(new URL("/dashboard", req.url));

  } catch (err) {
    console.error("Verification error:", err);
    return NextResponse.redirect(new URL("/login?error=server-error", req.url));
  }
}