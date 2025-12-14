// app/api/user/onboarding-complete/route.ts
import { NextResponse } from "next/server";
import { verifyAuth } from "@/lib/auth";
import { cookies } from "next/headers";
import User from "@/models/User";
import { Connection } from "@/lib/db/connection";

export async function POST(req: Request) {
  try {
    await Connection();

    // Get token from cookie
    const cookiesStore = await cookies();
    const token = cookiesStore.get("auth_token")?.value;
    
    if (!token) {
      return NextResponse.json(
        { error: "عدم احراز هویت" },
        { status: 401 }
      );
    }

    // Verify token
    const payload = await verifyAuth(token);
    if (!payload) {
      return NextResponse.json(
        { error: "توکن نامعتبر" },
        { status: 401 }
      );
    }

    const userId = payload.id;
    
    // Update user's onboarding status
    await User.findByIdAndUpdate(userId, {
      onboardingCompleted: true,
    });

    return NextResponse.json({ 
      success: true,
      message: "فرآیند ثبت‌نام با موفقیت تکمیل شد" 
    });
  } catch (err) {
    console.error("Onboarding complete error:", err);
    return NextResponse.json(
      { error: "خطای سرور داخلی" },
      { status: 500 }
    );
  }
}