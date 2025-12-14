// app/api/auth/me/route.ts
import { NextResponse } from "next/server";
import { verifyAuth } from "@/lib/auth";
import { cookies } from "next/headers";
import User from "@/models/User";
import { Connection } from "@/lib/db/connection";

export async function GET(req: Request) {
  try {
    await Connection();

    // Get token from cookie
    const cookiesStore = await cookies();
    const token = cookiesStore.get("auth_token")?.value;
    
    if (!token) {
      return NextResponse.json(
        { authenticated: false, error: "توکن احراز هویت یافت نشد" },
        { status: 401 }
      );
    }

    // Verify token
    const payload = await verifyAuth(token);
    if (!payload) {
      return NextResponse.json(
        { authenticated: false, error: "توکن نامعتبر" },
        { status: 401 }
      );
    }

    const userId = payload.id;
    
    // Get user from database
    const user = await User.findById(userId).select('-__v');
    
    if (!user) {
      return NextResponse.json(
        { authenticated: false, error: "کاربر یافت نشد" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      authenticated: true,
      user: {
        id: user._id,
        name: user.name,
        lastName: user.lastName,
        userName: user.userName,
        email: user.email,
        phoneNumber: user.phoneNumber,
        role: user.role,
        onboardingCompleted: user.onboardingCompleted,
        plan: user.plan,
        credits: user.credits,
        referralSource: user.referralSource,
        affiliateBalance: user.affiliateBalance,
      }
    });
  } catch (err) {
    console.error('Get user error:', err);
    return NextResponse.json(
      { authenticated: false, error: "خطای سرور" },
      { status: 500 }
    );
  }
}