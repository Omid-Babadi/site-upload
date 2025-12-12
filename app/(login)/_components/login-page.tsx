"use client";

import { useState } from "react";
import { Mail, User, ArrowRight, Mountain } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import MountainAnimation from "@/app/(login)/_components/image-banner";
import GridPattern from "@/app/(login)/_components/grid-pattern";

export default function LoginPage() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{
    type: "info" | "error" | "success";
    text: string;
  } | null>(null);

  const pushMessage = (type: "info" | "error" | "success", text: string) => {
    setMessage({ type, text });
    setTimeout(() => setMessage(null), 6000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    if (!email.trim()) {
      pushMessage("error", "لطفا ایمیل خود را وارد کنید.");
      return;
    }

    if (isSignUp && !username.trim()) {
      pushMessage("error", "لطفا نام کاربری (username) را وارد کنید.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/auth/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          username: isSignUp ? username.trim() : undefined,
          isSignUp,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        pushMessage(
          "success",
          "لینک جادویی ارسال شد — لطفا ایمیل (و پوشه اسپم) خود را بررسی کنید."
        );
        setUsername("");
      } else {
        pushMessage("error", data?.error || "ارسال لینک جادویی ناموفق بود.");
      }
    } catch (err) {
      console.error(err);
      pushMessage("error", "خطای شبکه. دوباره تلاش کنید.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden mt-20 mb-20 bg-gray-50">
      <GridPattern />

      <div className="relative z-10 flex min-h-screen">
        {/* Left - Form */}
        <div className="flex w-full items-center justify-center px-6 py-12 lg:w-1/2 lg:px-12">
          <div className="w-full max-w-md">

            {/* Logo */}
            <div className="mb-8 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-600 shadow-[0_4px_20px_rgba(6,182,212,0.2)]">
                <Mountain />
              </div>
              <span className="text-2xl font-bold tracking-tight text-gray-900">سامیت</span>
            </div>

            {/* Card */}
            <div className="rounded-2xl bg-white p-8 shadow-[0_10px_40px_rgba(0,0,0,0.08)]">
              <div className="mb-6">
                <h1 className="text-3xl font-bold tracking-tight text-gray-900">
                  {isSignUp ? "ایجاد حساب کاربری" : "خوش آمدید"}
                </h1>
                <p className="mt-2 text-gray-600">
                  {isSignUp ? "سفر خود را امروز با ما آغاز کنید" : "برای ورود لینک جادویی دریافت کنید"}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Username (SIGN UP only) */}
                {isSignUp && (
                  <div className="space-y-2">
                    <Label htmlFor="username" className="text-sm font-medium text-gray-700">
                      نام کاربری (Username)
                    </Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                      <Input
                        id="username"
                        type="text"
                        placeholder="yourname"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="h-12 border-gray-300 bg-gray-50 pl-11 text-gray-900 placeholder:text-gray-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                      />
                    </div>
                  </div>
                )}

                {/* Email */}
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                    آدرس ایمیل
                  </Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="h-12 border-gray-300 bg-gray-50 pl-11 text-gray-900 placeholder:text-gray-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                    />
                  </div>
                </div>

                {!isSignUp && (
                  <div className="flex items-center gap-2">
                    <Checkbox id="remember" className="border-gray-300 data-[state=checked]:bg-cyan-600 data-[state=checked]:border-cyan-600" />
                    <Label htmlFor="remember" className="text-sm text-gray-600">
                      مرا به خاطر بسپار
                    </Label>
                  </div>
                )}

                <Button
                  type="submit"
                  disabled={loading}
                  className="h-12 w-full bg-cyan-600 text-white hover:bg-cyan-700 font-semibold shadow-sm hover:shadow transition-all"
                >
                  {loading
                    ? "در حال ارسال..."
                    : isSignUp
                    ? "ایجاد حساب کاربری"
                    : "ارسال لینک جادویی"}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </form>

              <p className="mt-6 text-center text-sm text-gray-600">
                {isSignUp ? "قبلا حساب دارید؟" : "حساب ندارید؟"}{" "}
                <button
                  type="button"
                  onClick={() => setIsSignUp(!isSignUp)}
                  className="font-semibold text-cyan-600 hover:text-cyan-700"
                >
                  {isSignUp ? "ورود" : "ثبت‌نام"}
                </button>
              </p>

              {message && (
                <div
                  className={`mt-4 rounded-md p-3 text-sm ${
                    message.type === "error"
                      ? "bg-red-50 text-red-700 border border-red-100"
                      : message.type === "success"
                      ? "bg-cyan-50 text-cyan-700 border border-cyan-100"
                      : "bg-blue-50 text-blue-700 border border-blue-100"
                  }`}
                >
                  {message.text}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="hidden lg:flex lg:w-1/2 items-center justify-center p-12">
          <div className="relative w-full max-w-xl aspect-square rounded-3xl bg-white shadow-lg overflow-hidden">
            <MountainAnimation />
            <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-gray-900/70">
              <h2 className="text-2xl font-bold text-white">به قله‌های جدید برسید</h2>
              <p className="mt-2 text-gray-200">
                به هزاران کاربری بپیوندید که با سامیت در حال رشد موفقیت خود هستند.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}