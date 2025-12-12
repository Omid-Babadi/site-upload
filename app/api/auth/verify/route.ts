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
      // build absolute URL relative to this request
      return NextResponse.redirect(new URL("/login?error=missing-token", req.url));
    }

    // Verify magic JWT
    const { payload } = await jwtVerify(token, new TextEncoder().encode(process.env.MAGIC_LINK_SECRET!));
    const email = String(payload.email || "");
    const newUserFlag = Boolean((payload as any).newUser);

    // Find or create user
    let user = await User.findOne({ email });
    if (!user && newUserFlag) {
      user = await User.create({
        email,
        userName: email.split("@")[0], // default username (adjust if you require validation)
        role: "user",
        affiliate: "",
        isPremium: false,
      });
    }

    if (!user) {
      return NextResponse.redirect(new URL("/login?error=user-not-found", req.url));
    }

    // Create session JWT (longer lived)
    const sessionToken = await new SignJWT({
      id: user._id.toString(),
      role: user.role,
    })
      .setProtectedHeader({ alg: "HS256" })
      .setExpirationTime("7d")
      .sign(new TextEncoder().encode(process.env.JWT_SESSION_SECRET!));

    // NOTE: cookies() returns a Promise in App Route — await it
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

    // Redirect to dashboard (absolute relative to request)
    return NextResponse.redirect(new URL("/dashboard", req.url));
  } catch (err) {
    console.error("Verify error:", err);
    // invalid token or other error -> show login with message
    return NextResponse.redirect(new URL("/login?error=invalid-link", req.url));
  }
}
