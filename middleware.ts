// middleware.ts
import { jwtVerify } from "jose";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { Connection } from "@/lib/db";
import User from "@/models/User";

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  const PUBLIC_PATHS = [
    "/login",
    "/api/auth/request",
    "/api/auth/verify",
    "/_next/",
  ];

  if (PUBLIC_PATHS.some((p) => pathname.startsWith(p))) {
    return NextResponse.next();
  }

  const cookie = req.cookies.get("auth_token");
  const token = cookie?.value;

  if (!token) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  try {
    const { payload } = await jwtVerify(
      token,
      new TextEncoder().encode(process.env.JWT_SESSION_SECRET!)
    );

    await Connection();
    const user = await User.findById(payload.id);

    if (!user || user.sessionVersion !== payload.sessionVersion) {
      return NextResponse.redirect(new URL("/login", req.url));
    }

    if (pathname.startsWith("/admin") && payload.role !== "admin") {
      return NextResponse.redirect(new URL("/not-authorized", req.url));
    }

    return NextResponse.next();
  } catch (err) {
    console.error("middleware jwt verify error:", err);
    return NextResponse.redirect(new URL("/login", req.url));
  }
}

export const config = {
  matcher: ["/admin/:path*", "/dashboard/:path*"],
};
