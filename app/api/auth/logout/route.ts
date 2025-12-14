// app/api/auth/logout/route.ts
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { jwtVerify } from "jose";
import User from "@/models/User";
import { Connection } from "@/lib/db/connection";

const clearAuthCookie = () => {
  cookies().set({
    name: "auth_token",
    value: "",
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    expires: new Date(0),
  });
};

export async function POST() {
  try {
    const token = cookies().get("auth_token")?.value;

    if (token) {
      await Connection();

      const { payload } = await jwtVerify(
        token,
        new TextEncoder().encode(process.env.JWT_SESSION_SECRET!)
      );

      // Invalidate session by incrementing sessionVersion
      await User.findByIdAndUpdate(payload.id, { $inc: { sessionVersion: 1 } });
    }

    clearAuthCookie();
    return NextResponse.json({ message: "Logout successful" });
  } catch (err) {
    console.error("Logout error:", err);
    clearAuthCookie();
    return NextResponse.json({ error: "An error occurred during logout" }, { status: 500 });
  }
}
