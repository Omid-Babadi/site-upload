"use client"

import type React from "react"

import { useState } from "react"
import { ArrowRight, CheckCircle2, Mail } from "lucide-react"
import { Button } from "@/components/ui/button-color"
import { Input } from "@/components/ui/input"

export function NewsletterSection() {
  const [email, setEmail] = useState("")
  const [isSubscribed, setIsSubscribed] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setIsSubscribed(true)
      setEmail("")
    }
  }

  return (
    <section id="subscribe" className="py-20 bg-gradient-to-b from-cyan-50/30 to-background">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center">
          {/* آیکون cyan در بالا */}
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-cyan-100 rounded-full">
              <Mail className="h-6 w-6 text-cyan-600" />
            </div>
          </div>
          
          <span className="text-cyan-600 font-medium text-sm tracking-wide uppercase">خبرنامه</span>
          <h2 className="mt-4 text-3xl md:text-4xl font-bold text-foreground text-balance">
            همیشه یک قدم <span className="text-cyan-600">جلوتر</span> باشید
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            آخرین مقالات، دیدگاه‌ها و به‌روزرسانی‌ها را مستقیم به ایمیل خود دریافت کنید. 
            <span className="text-cyan-600 font-medium"> بدون هرزنامه</span>، فقط محتوای با کیفیت.
          </p>

          {isSubscribed ? (
            <div className="mt-8 p-4 bg-cyan-50 border border-cyan-200 rounded-lg flex items-center justify-center gap-3 text-cyan-700">
              <div className="p-2 bg-cyan-100 rounded-full">
                <CheckCircle2 className="h-5 w-5 text-cyan-600" />
              </div>
              <div className="text-right">
                <span className="font-bold">از عضویت شما متشکریم!</span>
                <p className="text-sm mt-1">یک ایمیل تایید برای شما ارسال شد.</p>
              </div>
            </div>
          ) : (
            <>
              <form onSubmit={handleSubmit} className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <div className="flex-1 relative">
                  <Input
                    type="email"
                    placeholder="ایمیل خود را وارد کنید"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-12 bg-background border-cyan-200 focus:border-cyan-500 focus:ring-cyan-500 h-12"
                    required
                  />
                  <Mail className="absolute right-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-cyan-400" />
                </div>
                <div className="relative inline-block">
                <Button
                    type="submit"
                    variant="boost"
                    glow
                    className="h-12 px-6 rounded-full text-white group"
                >
                    عضویت
                    <ArrowRight className="mr-2 h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                </Button>
                </div>
              </form>
              
              {/* آمار با رنگ cyan */}
              <div className="mt-8 flex justify-center gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-cyan-600">۵۰۰۰+</div>
                  <div className="text-sm text-muted-foreground">عضو فعال</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-cyan-600">۹۸٪</div>
                  <div className="text-sm text-muted-foreground">رضایت</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-cyan-600">هفتگی</div>
                  <div className="text-sm text-muted-foreground">ارسال</div>
                </div>
              </div>
            </>
          )}

          <p className="mt-6 text-xs text-muted-foreground">
            با عضویت در خبرنامه، با سیاست حفظ حریم خصوصی ما موافقت می‌کنید. 
            <span className="text-cyan-600 font-medium"> می‌توانید هر زمان لغو عضویت کنید.</span>
          </p>
        </div>
      </div>
    </section>
  )
}