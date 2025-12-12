"use client"

import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button-color"

export function CtaSection() {
  return (
    <section className="py-32 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black tracking-tight mb-6 text-balance">
            آماده‌اید چیزی <span className="text-cyan-500">شگفت‌انگیز</span> را با هم بسازیم؟
          </h2>
          <p className="text-black/60 text-lg mb-10 max-w-2xl mx-auto">
            بیایید درباره اینکه چگونه می‌توانیم به تبدیل چشم‌انداز شما به واقعیت کمک کنیم گفت‌وگو کنیم. تیم ما آماده است ایده‌های شما را به
            زندگی بیاورد.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <div className="relative inline-block">
            <Button
              size="lg"
              variant="boost"
              glow
              className="px-8 py-6 text-lg rounded-full text-white group"
            >
              شروع یک پروژه
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

            <Button
              size="lg"
              variant="outline"
              className="border-black/20 text-black hover:bg-black hover:text-white px-8 py-6 text-lg rounded-full bg-transparent"
            >
              مشاهده نمونه‌کارهای ما
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
