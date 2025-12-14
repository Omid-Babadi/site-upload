"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CheckCircle2, Loader2 } from "lucide-react"
import { useRouter } from "next/navigation"

type Step = "personal" | "referral" | "upgrade"

export function OnboardingWizard() {
  const [currentStep, setCurrentStep] = useState<Step>("personal")
  const [formData, setFormData] = useState({
    name: "",
    lastName: "",
    phoneNumber: "",
    referralSource: "",
  })
  const [errors, setErrors] = useState({
    name: false,
    lastName: false,
    phoneNumber: false,
  })
  const [loading, setLoading] = useState(false)
  const [submitError, setSubmitError] = useState("")
  const router = useRouter()

  const validatePersonalInfo = () => {
    const newErrors = {
      name: !formData.name.trim(),
      lastName: !formData.lastName.trim(),
      phoneNumber: !formData.phoneNumber.trim(),
    }
    setErrors(newErrors)
    return !Object.values(newErrors).some(Boolean)
  }

  const validatePhoneNumber = (phone: string) => {
    // Iranian phone number validation (09xxxxxxxxx or +98xxxxxxxxxx)
    const phoneRegex = /^(\+98|0)?9\d{9}$/
    return phoneRegex.test(phone.replace(/\s+/g, ''))
  }

  const handlePersonalNext = () => {
    if (validatePersonalInfo()) {
      if (!validatePhoneNumber(formData.phoneNumber)) {
        setSubmitError("فرمت شماره تماس معتبر نیست. لطفا شماره موبایل ایرانی وارد کنید.")
        return
      }
      setCurrentStep("referral")
      setSubmitError("")
    }
  }

  const handleReferralNext = () => {
    setCurrentStep("upgrade")
  }

  const handleOnboardingComplete = async (skipUpgrade: boolean = false) => {
    setLoading(true)
    setSubmitError("")

    try {
      // First update profile
      const updateRes = await fetch("/api/user/update-profile", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          lastName: formData.lastName.trim(),
          phoneNumber: formData.phoneNumber.trim(),
          referralSource: formData.referralSource,
        }),
        credentials: "include",
      })

      const updateData = await updateRes.json()

      if (!updateRes.ok) {
        throw new Error(updateData.error || "خطا در بروزرسانی پروفایل")
      }

      // Then mark onboarding as complete
      const completeRes = await fetch("/api/user/onboarding-complete", {
        method: "POST",
        credentials: "include",
      })

      const completeData = await completeRes.json()

      if (!completeRes.ok) {
        throw new Error(completeData.error || "خطا در تکمیل فرآیند ثبت‌نام")
      }

      // Redirect to dashboard
      if (skipUpgrade) {
        router.push("/dashboard")
      } else {
        // For upgrade option, you can redirect to pricing page
        router.push("/pricing")
      }
    } catch (error) {
      console.error("خطای ثبت‌نام:", error)
      setSubmitError(error instanceof Error ? error.message : "خطای ناشناخته، لطفا دوباره تلاش کنید")
      setLoading(false)
    }
  }

  const handleSkipUpgrade = () => {
    handleOnboardingComplete(true)
  }

  const handleUpgrade = () => {
    handleOnboardingComplete(false)
  }

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Progress indicator */}
        <div className="mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            {["personal", "referral", "upgrade"].map((step, index) => (
              <div key={step} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all ${
                    currentStep === step
                      ? "bg-cyan-400 text-white scale-110"
                      : ["personal", "referral", "upgrade"].indexOf(currentStep) > index
                        ? "bg-black text-white"
                        : "bg-gray-200 text-gray-500"
                  }`}
                >
                  {index + 1}
                </div>
                {index < 2 && (
                  <div
                    className={`w-20 h-1 mx-2 transition-all ${
                      ["personal", "referral", "upgrade"].indexOf(currentStep) > index ? "bg-black" : "bg-gray-200"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step content */}
        <div className="bg-white rounded-3xl border-2 border-white p-8 md:p-12 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] transition-all hover:shadow-[16px_16px_0px_0px_rgba(0,0,0,1)]">
          {currentStep === "personal" && (
            <div className="space-y-8 animate-fadeIn">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold text-black mb-3">بیایید شروع کنیم</h2>
                <p className="text-lg text-gray-600">لطفاً اطلاعات شخصی خود را تکمیل کنید</p>
              </div>

              <div className="space-y-6">
                <div>
                  <Label htmlFor="name" className="text-black text-base font-medium mb-2 block">
                    نام *
                  </Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => {
                      setFormData({ ...formData, name: e.target.value })
                      if (errors.name) setErrors({ ...errors, name: false })
                    }}
                    className={`h-14 text-lg bg-white border-2 ${
                      errors.name ? "border-red-500" : "border-gray-300"
                    } focus:border-cyan-400 focus:ring-cyan-400 text-black`}
                    placeholder="علی"
                    disabled={loading}
                  />
                  {errors.name && <p className="text-red-500 text-sm mt-1">نام الزامی است</p>}
                </div>

                <div>
                  <Label htmlFor="lastName" className="text-black text-base font-medium mb-2 block">
                    نام خانوادگی *
                  </Label>
                  <Input
                    id="lastName"
                    value={formData.lastName}
                    onChange={(e) => {
                      setFormData({ ...formData, lastName: e.target.value })
                      if (errors.lastName) setErrors({ ...errors, lastName: false })
                    }}
                    className={`h-14 text-lg bg-white border-2 ${
                      errors.lastName ? "border-red-500" : "border-gray-300"
                    } focus:border-cyan-400 focus:ring-cyan-400 text-black`}
                    placeholder="احمدی"
                    disabled={loading}
                  />
                  {errors.lastName && <p className="text-red-500 text-sm mt-1">نام خانوادگی الزامی است</p>}
                </div>

                <div>
                  <Label htmlFor="phoneNumber" className="text-black text-base font-medium mb-2 block">
                    شماره موبایل *
                  </Label>
                  <Input
                    id="phoneNumber"
                    type="tel"
                    value={formData.phoneNumber}
                    onChange={(e) => {
                      setFormData({ ...formData, phoneNumber: e.target.value })
                      if (errors.phoneNumber) setErrors({ ...errors, phoneNumber: false })
                      setSubmitError("")
                    }}
                    className={`h-14 text-lg bg-white border-2 ${
                      errors.phoneNumber ? "border-red-500" : "border-gray-300"
                    } focus:border-cyan-400 focus:ring-cyan-400 text-black`}
                    placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                    disabled={loading}
                  />
                  {errors.phoneNumber && <p className="text-red-500 text-sm mt-1">شماره موبایل الزامی است</p>}
                  <p className="text-gray-500 text-xs mt-1">فرمت: ۰۹۱۲۳۴۵۶۷۸۹ یا ۹۸۹۱۲۳۴۵۶۷۸۹+</p>
                </div>
              </div>

              {submitError && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-red-600 text-sm">{submitError}</p>
                </div>
              )}

              <Button
                onClick={handlePersonalNext}
                disabled={loading}
                className="w-full h-14 text-lg font-semibold bg-cyan-400 hover:bg-cyan-500 text-black border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 className="ml-2 h-4 w-4 animate-spin" />
                    در حال پردازش...
                  </>
                ) : (
                  "ادامه"
                )}
              </Button>
            </div>
          )}

          {currentStep === "referral" && (
            <div className="space-y-8 animate-fadeIn">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold text-black mb-3">چطور با ما آشنا شدید؟</h2>
                <p className="text-lg text-gray-600">به ما کمک کنید تا بهتر شما را بشناسیم</p>
              </div>

              <div className="space-y-6">
                <div>
                  <Label htmlFor="referralSource" className="text-black text-base font-medium mb-2 block">
                    نحوه آشنایی
                  </Label>
                  <Select
                    value={formData.referralSource}
                    onValueChange={(value) => setFormData({ ...formData, referralSource: value })}
                    disabled={loading}
                  >
                    <SelectTrigger className="h-14 text-lg bg-white border-2 border-gray-300 focus:border-cyan-400 focus:ring-cyan-400 text-black">
                      <SelectValue placeholder="یک گزینه انتخاب کنید" />
                    </SelectTrigger>
                    <SelectContent className="bg-white border-2 border-black">
                      <SelectItem value="social-media" className="text-lg">
                        شبکه‌های اجتماعی
                      </SelectItem>
                      <SelectItem value="search-engine" className="text-lg">
                        موتورهای جستجو
                      </SelectItem>
                      <SelectItem value="friend" className="text-lg">
                        معرفی دوستان
                      </SelectItem>
                      <SelectItem value="advertisement" className="text-lg">
                        تبلیغات
                      </SelectItem>
                      <SelectItem value="other" className="text-lg">
                        سایر
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Button
                onClick={handleReferralNext}
                disabled={loading}
                className="w-full h-14 text-lg font-semibold bg-cyan-400 hover:bg-cyan-500 text-black border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 className="ml-2 h-4 w-4 animate-spin" />
                    در حال پردازش...
                  </>
                ) : (
                  "ادامه"
                )}
              </Button>
            </div>
          )}

          {currentStep === "upgrade" && (
            <div className="space-y-8 animate-fadeIn">
              <div className="text-center">
                <div className="w-20 h-20 bg-cyan-400 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-10 h-10 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h2 className="text-4xl md:text-5xl font-bold text-black mb-3">ویژگی‌های ویژه را فعال کنید</h2>
                <p className="text-lg text-gray-600 max-w-lg mx-auto">
                  برای دسترسی به تمامی ویژگی‌ها، دوره‌های نامحدود و محتوای اختصاصی، اشتراک ویژه تهیه کنید
                </p>
              </div>

              <div className="bg-gray-50 rounded-2xl p-8 border-2 border-gray-200">
                <h3 className="text-2xl font-bold text-black mb-4">مزایای اشتراک ویژه</h3>
                <ul className="space-y-3">
                  {[
                    "دسترسی به تمامی دوره‌های ویژه",
                    "محتوای ویدیویی نامحدود",
                    "پشتیبانی اولویت‌دار",
                    "برنامه‌های صدور گواهینامه",
                    "دسترسی به جامعه اختصاصی",
                  ].map((benefit, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <CheckCircle2 className="w-6 h-6 text-cyan-400 flex-shrink-0" />
                      <span className="text-lg text-black">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  onClick={handleSkipUpgrade}
                  disabled={loading}
                  variant="outline"
                  className="flex-1 h-14 text-lg font-semibold bg-white hover:bg-gray-100 text-black border-2 border-black disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <Loader2 className="ml-2 h-4 w-4 animate-spin" />
                      در حال پردازش...
                    </>
                  ) : (
                    "فعلا رد شوم"
                  )}
                </Button>
                <Button
                  onClick={handleUpgrade}
                  disabled={loading}
                  className="flex-1 h-14 text-lg font-semibold bg-cyan-400 hover:bg-cyan-500 text-black border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <Loader2 className="ml-2 h-4 w-4 animate-spin" />
                      در حال پردازش...
                    </>
                  ) : (
                    "ارتقا به ویژه"
                  )}
                </Button>
              </div>

              {submitError && (
                <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-red-600 text-sm">{submitError}</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Step indicator text */}
        {currentStep !== "success" && (
          <p className="text-center mt-6 text-gray-500 text-sm">
            مرحله {currentStep === "personal" ? "۱" : currentStep === "referral" ? "۲" : "۳"} از ۳
          </p>
        )}

        {/* Navigation buttons */}
        {currentStep !== "personal" && (
          <div className="text-center mt-6">
            <button
              type="button"
              onClick={() => setCurrentStep(currentStep === "referral" ? "personal" : "referral")}
              className="text-sm text-gray-600 hover:text-gray-900 font-medium"
              disabled={loading}
            >
              بازگشت به مرحله قبل
            </button>
          </div>
        )}
      </div>
    </div>
  )
}