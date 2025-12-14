// middleware.ts
import { jwtVerify } from "jose";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import User from "@/models/User";
import { Connection } from "@/lib/db/connection";

// Define a type for the JWT payload
interface JWTPayload {
  id: string;
  role: "user" | "admin";
  onboardingCompleted: boolean;
  sessionVersion: number;
  iat: number;
  exp: number;
}

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  const PUBLIC_PATHS = [
    "/login",
    "/api/auth/request",
    "/api/auth/verify",
    "/_next/",
    "/onboarding"
  ];

  if (PUBLIC_PATHS.some((p) => pathname.startsWith(p))) {
    return NextResponse.next();
  }

  const token = req.cookies.get("auth_token")?.value;

  if (!token) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  try {
    const { payload } = await jwtVerify<JWTPayload>(
      token,
      new TextEncoder().encode(process.env.JWT_SESSION_SECRET!)
    );

    // **Session Revocation Check**
    await Connection();
    const user = await User.findById(payload.id).select("sessionVersion").lean();

    if (!user || user.sessionVersion !== payload.sessionVersion) {
      // Clear invalid cookie and redirect
      const response = NextResponse.redirect(new URL("/login?error=session-expired", req.url));
      response.cookies.set("auth_token", "", { expires: new Date(0) });
      return response;
    }

    // **Onboarding Enforcement**
    if (!payload.onboardingCompleted && !pathname.startsWith("/onboarding")) {
      return NextResponse.redirect(new URL("/onboarding", req.url));
    }

    // **Correct Role Authorization**
    if (pathname.startsWith("/admin") && payload.role !== "admin") {
      return NextResponse.redirect(new URL("/not-authorized", req.url));
    }

    return NextResponse.next();
  } catch (err) {
    console.error("Middleware JWT verification error:", err);
    // Clear invalid cookie
    const response = NextResponse.redirect(new URL("/login?error=invalid-token", req.url));
    response.cookies.set("auth_token", "", { expires: new Date(0) });
    return response;
  }
}

export const config = {
  matcher: ["/admin/:path*", "/dashboard/:path*", "/onboarding/:path*"],
};
