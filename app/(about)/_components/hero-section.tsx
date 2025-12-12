"use client"

import { motion } from "framer-motion"
import { ArrowDown } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center px-6 py-24 mt-10">
      <div className="max-w-5xl mx-auto text-center">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-block text-cyan-500 font-medium tracking-widest uppercase text-sm mb-6"
        >
          درباره ما
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold text-black tracking-tight mb-8 text-balance"
        >
          ما می‌سازیم
          <span className="block text-cyan-500">تجربه‌های دیجیتال</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-black/70 max-w-2xl mx-auto leading-relaxed mb-12"
        >
          ما تیمی از طراحان، توسعه‌دهندگان و استراتژیست‌ها هستیم که با اشتیاق به خلق
          محصولات دیجیتال متمایز می‌پردازیم که تفاوتی واقعی ایجاد می‌کنند.
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex items-center justify-center"
        >
          <a
            href="#mission"
            className="group flex items-center gap-2 text-black/60 hover:text-cyan-500 transition-colors"
          >
            <span className="text-sm font-medium">داستان ما را کشف کنید</span>
            <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
          </a>
        </motion.div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-2 h-2 bg-cyan-500 rounded-full" />
      <div className="absolute bottom-40 right-20 w-3 h-3 bg-black rounded-full" />
      <div className="absolute top-1/3 right-10 w-1 h-20 bg-cyan-500/30" />
    </section>
  )
}
