// app/api/auth/verify/route.ts
import { NextResponse } from "next/server";
import { SignJWT } from "jose";
import { cookies } from "next/headers";
import User from "@/models/User";
import MagicLink from "@/models/MagicLink";
import { Connection } from "@/lib/db/connection";
import bcrypt from "bcrypt";

export async function GET(req: Request) {
  try {
    await Connection();

    const url = new URL(req.url);
    const token = url.searchParams.get("token");
    if (!token) {
      return NextResponse.redirect(
        new URL("/login?error=missing-token", req.url)
      );
    }

    const magicLinks = await MagicLink.find({
      expiresAt: { $gt: new Date() },
      used: false,
    });
    
    let magicLink;
    for (const link of magicLinks) {
        const isMatch = await bcrypt.compare(token, link.tokenHash);
        if (isMatch) {
            magicLink = link;
            break;
        }
    }

    if (!magicLink) {
        return NextResponse.redirect(
            new URL("/login?error=invalid-link", req.url)
        );
    }
    
    magicLink.used = true;
    await magicLink.save();

    let user = await User.findOne({ email: magicLink.email });
    let isNewUser = false;

    if (!user) {
      user = await User.create({
        email: magicLink.email,
        userName: magicLink.username,
        role: "user",
        onboardingCompleted: false,
      });
      isNewUser = true;
    }

    const sessionToken = await new SignJWT({
      id: user._id.toString(),
      role: user.role,
      onboardingCompleted: user.onboardingCompleted,
      sessionVersion: user.sessionVersion,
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
      sameSite: "strict",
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
    return NextResponse.redirect(
      new URL("/login?error=invalid-link", req.url)
    );
  }
}