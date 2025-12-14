// app/api/auth/verify/route.ts
import { NextResponse } from "next/server";
import { jwtVerify, SignJWT } from "jose";
import { cookies } from "next/headers";
import User from "@/models/User";
import { Connection } from "@/lib/db/connection";

export async function GET(req: Request) {
  try {
    await Connection();

    const url = new URL(req.url);
    const token = url.searchParams.get("token");
    if (!token) {
      return NextResponse.redirect(new URL("/login?error=missing-token", req.url));
    }

    // Verify magic JWT
    const { payload } = await jwtVerify(
      token, 
      new TextEncoder().encode(process.env.MAGIC_LINK_SECRET!)
    );
    
    const email = String(payload.email || "");
    const newUserFlag = Boolean((payload as any).newUser);
    const usernameFromPayload = String((payload as any).username || ""); // Get username from payload

    // Find or create user
    let user = await User.findOne({ email });
    let isNewUser = false;
    
    if (!user && newUserFlag) {
      // Create new user with username from signup
      user = await User.create({
        email,
        userName: usernameFromPayload || email.split("@")[0], // Use username from signup or email prefix
        role: "user",
        onboardingCompleted: false, // New users need onboarding
        affiliate: "",
        isPremium: false,
      });
      isNewUser = true;
    }

    if (!user) {
      return NextResponse.redirect(new URL("/login?error=user-not-found", req.url));
    }

    // Check if user needs onboarding
    const needsOnboarding = !user.onboardingCompleted;

    // Create session JWT (include onboarding status)
    const sessionToken = await new SignJWT({
      id: user._id.toString(),
      role: user.role,
      onboardingCompleted: user.onboardingCompleted,
    })
      .setProtectedHeader({ alg: "HS256" })
      .setExpirationTime("7d")
      .sign(new TextEncoder().encode(process.env.JWT_SESSION_SECRET!));

    // Set the cookie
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

    // Redirect based on onboarding status
    if (needsOnboarding) {
      return NextResponse.redirect(new URL("/onboarding", req.url));
    } else {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }
  } catch (err) {
    console.error("Verify error:", err);
    return NextResponse.redirect(new URL("/login?error=invalid-link", req.url));
  }
}