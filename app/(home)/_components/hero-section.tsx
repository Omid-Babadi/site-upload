"use client"

import { Button } from "@/components/ui/button-color"
import { ArrowRight, Sparkles } from "lucide-react"
import { motion } from "framer-motion"
import { AIChatSection } from "@/app/(home)/_components/ai-chat-section"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 md:pt-20 px-4 sm:px-6 mt-15">
      {/* Square Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Gradient Orbs - Responsive sizing */}
      <div className="absolute top-1/4 left-1/4 w-64 h-64 md:w-96 md:h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 md:w-96 md:h-96 bg-emerald-500/5 rounded-full blur-3xl" />

      {/* Larger cyan blur circle - Responsive */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] sm:w-[600px] sm:h-[600px] md:w-[800px] md:h-[800px] bg-cyan-500/10 rounded-full blur-[80px] md:blur-[120px]" />

      <div className="relative z-10 w-full max-w-5xl mx-auto text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 bg-foreground text-background text-xs sm:text-sm px-3 sm:px-4 py-1.5 sm:py-2 rounded-full mb-6 md:mb-8 shadow-lg mx-2"
        >
          <span className="bg-cyan-500 text-white text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5 rounded-full font-medium">
            جدید
          </span>
          مسیرهای یادگیری هوشمند با هوش مصنوعی
          <ArrowRight className="h-3 w-3 sm:h-4 sm:w-4" />
        </motion.div>

        {/* Main Heading - Responsive text sizes */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-foreground mb-4 md:mb-6 tracking-tight px-2"
        >
          مسیر حرفه‌ای شدن شما
          <br />
          در{" "}
          <span className="text-cyan-500 relative">
            <span className="relative z-10 drop-shadow-[0_2px_20px_rgba(6,182,212,0.4)] sm:drop-shadow-[0_2px_30px_rgba(6,182,212,0.5)]">
              برنامه‌نویسی
            </span>
          </span>{" "}
          از اینجا شروع می‌شود
        </motion.h1>

        {/* Subtitle - Responsive */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground mb-6 md:mb-10 max-w-2xl mx-auto text-pretty relative z-20 px-2 sm:px-4"
        >
          در دزرا آکادمی، نقشه‌راه‌های شخصی‌سازی‌شده، تمرین‌های هوشمند، پروژه‌های واقعی و آموزش مبتنی بر هوش مصنوعی به شما کمک می‌کند دقیقاً بدانید چه مهارتی را، در چه زمانی و به چه ترتیبی یاد بگیرید—بدون سردرگمی.
        </motion.p>

        {/* CTA Buttons - Responsive */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center relative z-20 px-2"
        >
          <Button
            variant="boost"
            size="sm"
            className="px-8 py-5 rounded-full"
          >
            <Sparkles className="h-5 w-5" />
            شروع یادگیری رایگان
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="px-8 py-5 rounded-full bg-transparent"
          >
            مشاهده نقشه‌راه‌ها
          </Button>
        </motion.div>

        <AIChatSection />
      </div>
    </section>
  )
}