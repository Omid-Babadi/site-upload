"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"
import { motion } from "framer-motion"

export function CTASection() {
  return (
    <section className="py-32 px-6 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-3xl" />

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-cyan-500/10 text-cyan-600 text-sm px-4 py-2 rounded-full mb-8">
            <Sparkles className="h-4 w-4" />
            امروز قدم اول مسیرت را بردار
          </div>

          {/* Heading */}
          <h2 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
            آماده‌ای تبدیل به یک
            <br />
            <span className="text-cyan-500">برنامه‌نویس حرفه‌ای</span> شوی؟
          </h2>

          {/* Description */}
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto text-pretty">
            در Dezera Academy هر مسیر یادگیری بر اساس هدف، زمان و سطح واقعی شما طراحی می‌شود. 
            هزاران نفر مسیر شغلی‌شان را با نقشه‌راه‌های هوشمند ما تغییر داده‌اند؛ 
            تو هم فقط کافی‌ست شروع کنی.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-foreground text-background hover:bg-foreground/90 rounded-full px-10 py-6 text-lg font-medium shadow-xl hover:shadow-2xl transition-all group"
            >
              شروع رایگان
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="rounded-full px-10 py-6 text-lg font-medium border-2 hover:bg-muted bg-transparent"
            >
              مشاهده همه نقشه‌راه‌ها
            </Button>
          </div>

          {/* Trust Badges */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <span className="text-cyan-500">✓</span>
              بدون نیاز به کارت بانکی
            </div>
            <div className="flex items-center gap-2">
              <span className="text-cyan-500">✓</span>
              دسترسی رایگان همیشگی
            </div>
            <div className="flex items-center gap-2">
              <span className="text-cyan-500">✓</span>
              پشتیبانی و جامعه فعال
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
