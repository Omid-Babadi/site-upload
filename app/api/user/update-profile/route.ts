// app/api/user/update-profile/route.ts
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
        { error: "عدم احراز هویت - لطفا دوباره وارد شوید" },
        { status: 401 }
      );
    }

    // Verify token
    const payload = await verifyAuth(token);
    if (!payload) {
      return NextResponse.json(
        { error: "توکن نامعتبر - لطفا دوباره وارد شوید" },
        { status: 401 }
      );
    }

    const userId = payload.id;
    const body = await req.json();
    
    const { name, lastName, phoneNumber, referralSource } = body;

    // Validate required fields
    if (!name || !lastName || !phoneNumber) {
      return NextResponse.json(
        { error: "نام، نام خانوادگی و شماره تماس الزامی هستند" },
        { status: 400 }
      );
    }

    // Validate phone number format (optional)
    const phoneRegex = /^(\+98|0)?9\d{9}$/;
    if (!phoneRegex.test(phoneNumber.replace(/\s+/g, ''))) {
      return NextResponse.json(
        { error: "فرمت شماره تماس معتبر نیست" },
        { status: 400 }
      );
    }

    // Update user information
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      {
        name: name.trim(),
        lastName: lastName.trim(),
        phoneNumber: phoneNumber.trim(),
        ...(referralSource && { referralSource }),
      },
      { new: true, runValidators: true }
    );

    if (!updatedUser) {
      return NextResponse.json(
        { error: "کاربر یافت نشد" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "پروفایل با موفقیت به‌روزرسانی شد",
      user: {
        name: updatedUser.name,
        lastName: updatedUser.lastName,
        phoneNumber: updatedUser.phoneNumber,
      }
    });
  } catch (err) {
    console.error("Update profile error:", err);
    
    // Handle MongoDB duplicate key error
    if (err instanceof Error && err.message.includes('duplicate key')) {
      return NextResponse.json(
        { error: "این شماره تماس قبلاً توسط کاربر دیگری ثبت شده است" },
        { status: 409 }
      );
    }
    
    return NextResponse.json(
      { error: "خطای سرور داخلی" },
      { status: 500 }
    );
  }
}