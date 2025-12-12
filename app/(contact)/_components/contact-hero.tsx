"use client"

import { motion } from "framer-motion"
import { ArrowDown } from "lucide-react"

export function ContactHero() {
  return (
    <header className="relative min-h-[60vh] flex items-center justify-center px-4 md:px-8 overflow-hidden mt-10">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 left-10 w-72 h-72 rounded-full border border-primary/20"
          animate={{ scale: [1, 1.1, 1], rotate: 360 }}
          transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 rounded-full border border-primary/10"
          animate={{ scale: [1, 1.05, 1], rotate: -360 }}
          transition={{ duration: 25, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-primary/5"
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        />
      </div>

      <div className="relative z-10 text-center max-w-4xl mx-auto">
        <motion.p
          className="text-primary font-medium tracking-widest uppercase text-sm mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="font-bold text-cyan-500">با ما در تماس باشید</span>
        </motion.p>

        <motion.h1
          className="text-5xl md:text-7xl lg:text-8xl font-bold text-foreground tracking-tight mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <span className="text-balance"><strong className="text-cyan-500">بیایید</strong> یک</span>
          <br />
          <span className="text-primary">
            <strong className="text-cyan-500">گفت‌وگو</strong> را آغاز کنیم
          </span>
        </motion.h1>

        <motion.p
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <strong className="text-cyan-500">ما اینجا هستیم</strong> تا به شما کمک کنیم و به هر <strong className="text-cyan-500">سوالی</strong> که ممکن است داشته باشید پاسخ دهیم. <strong className="text-cyan-500">مشتاق</strong> شنیدن صدای شما هستیم.
        </motion.p>

        <motion.div className="mt-12" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
          <motion.button
            onClick={() => document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" })}
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            aria-label="اسکرول به فرم تماس"
          >
            <ArrowDown className="w-5 h-5 text-cyan-500" />
            <span className="font-bold text-cyan-500">فرم تماس</span>
          </motion.button>
        </motion.div>
      </div>
    </header>
  )
}