// app/api/auth/logout/route.ts
import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST() {
  const cookiesStore = await cookies();
  
  // Clear the auth token
  cookiesStore.delete("auth_token");
  
  return NextResponse.json({
    success: true,
    message: "با موفقیت خارج شدید"
  });
}