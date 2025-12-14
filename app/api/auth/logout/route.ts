// app/api/auth/logout/route.ts
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import User from "@/models/User";
import { jwtVerify } from "jose";

export async function POST(req: Request) {
  try {
    const cookie = cookies().get("auth_token");
    const token = cookie?.value;

    if (token) {
      const { payload } = await jwtVerify(
        token,
        new TextEncoder().encode(process.env.JWT_SESSION_SECRET!)
      );

      // Increment session version to invalidate all sessions
      await User.findByIdAndUpdate(payload.id, { $inc: { sessionVersion: 1 } });
    }
  } catch (err) {
    console.error("Logout error:", err);
    // Don't prevent logout if token verification fails
  }

  // Clear the auth token
  cookies().delete("auth_token");
  
  return NextResponse.json({
    success: true,
    message: "Successfully logged out"
  });
}
