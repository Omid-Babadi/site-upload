// app/onboarding/page.tsx
"use client";

import { useEffect, useState } from "react";
import { BrandAnimation } from "@/app/(onboarding)/_components/brand-animation";
import { OnboardingWizard } from "@/app/(onboarding)/_components/onboarding-wizard";
import { useRouter } from "next/navigation";

export default function OnboardingPage() {
  const [showWizard, setShowWizard] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);
  const router = useRouter();

  // Check if user is authenticated and needs onboarding
  useEffect(() => {
    const checkAuthAndOnboarding = async () => {
      try {
        const res = await fetch("/api/auth/me");
        const data = await res.json();

        if (!res.ok || !data.authenticated) {
          // Not authenticated, redirect to login
          router.push("/login");
          return;
        }

        setIsAuthenticated(true);

        if (data.user?.onboardingCompleted) {
          // Already completed onboarding, redirect to dashboard
          setHasCompletedOnboarding(true);
          router.push("/dashboard");
          return;
        }

        // User is authenticated and needs onboarding
        setLoading(false);
      } catch (err) {
        console.error("خطای بررسی احراز هویت:", err);
        router.push("/login");
      }
    };

    checkAuthAndOnboarding();
  }, [router]);

  // If user has completed onboarding, show loading until redirect
  if (hasCompletedOnboarding) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center mt-20">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">در حال انتقال به داشبورد...</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">در حال بارگذاری...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white mt-50">
      {!showWizard ? (
        <BrandAnimation onComplete={() => setShowWizard(true)} />
      ) : (
        <OnboardingWizard />
      )}
    </div>
  );
}