// app/api/auth/me/route.ts
import { NextResponse } from "next/server";
import { jwtVerify } from "jose";
import User from "@/models/User";
import { Connection } from "@/lib/db/connection";
import { cookies } from "next/headers";

export async function GET() {
  try {
    const cookie = cookies().get("auth_token");
    const token = cookie?.value;

    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { payload } = await jwtVerify(
      token,
      new TextEncoder().encode(process.env.JWT_SESSION_SECRET!)
    );

    await Connection();
    const user = await User.findById(payload.id).select("-password"); // Exclude password

    if (!user || user.sessionVersion !== payload.sessionVersion) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    return NextResponse.json(user);
  } catch (err) {
    console.error("Me endpoint error:", err);
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}