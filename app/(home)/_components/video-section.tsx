"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Play, Quote } from "lucide-react"

export function VideoSection() {
  const [isPlaying, setIsPlaying] = useState(false)

  return (
    <section className="py-24 px-6 overflow-x-hidden">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            پیامی از <span className="text-cyan-500">تیم ما</span>
          </h2>

          <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            در این بخش درباره مأموریت ما برای democratize کردن آموزش تکنولوژی 
            و در دسترس‌پذیر کردن یادگیری برای همه آشنا شوید.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Video */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl"
          >
            <div className="relative aspect-video rounded-3xl overflow-hidden bg-muted shadow-xl">
              <img
                src="/professional-team-video-thumbnail.jpg"
                alt="Team Video"
                className="w-full h-full object-cover"
              />

              {!isPlaying && (
                <button
                  onClick={() => setIsPlaying(true)}
                  className="absolute inset-0 flex items-center justify-center bg-black/30 hover:bg-black/40 transition-colors group"
                >
                  <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                    <Play className="h-8 w-8 text-foreground ml-1" fill="currentColor" />
                  </div>
                </button>
              )}
            </div>

            {/* Decorative safely clipped */}
            <div className="pointer-events-none">
              <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-emerald-500/10 rounded-full blur-3xl" />
              <div className="absolute -top-8 -left-8 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl" />
            </div>
          </motion.div>

          {/* Quote / Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-10"
          >
            <div className="relative">
              <Quote className="h-12 w-12 text-emerald-500/20 absolute -top-2 -left-2" />
              <blockquote className="text-2xl md:text-3xl font-medium text-foreground leading-relaxed pl-10">
                "مأموریت ما این است که عدم‌قطعیت را از مسیر یادگیری تکنولوژی حذف کنیم.  
                همه شایستگی داشتن یک مسیر شفاف به‌سوی موفقیت را دارند."
              </blockquote>
            </div>

            {/* Founder */}
            <div className="flex items-center gap-4 pl-10">
              <img
                src="/founder-portrait.png"
                alt="Founder"
                className="w-14 h-14 rounded-full object-cover border-2 border-emerald-500"
              />
              <div>
                <p className="font-semibold text-foreground">Alex Chen</p>
                <p className="text-muted-foreground text-sm">بنیان‌گذار، Dezera Academy</p>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
              {[
                { value: "۲۰۱۹", label: "سال تأسیس" },
                { value: "۵۰+", label: "کشور" },
                { value: "۱۵", label: "اعضای تیم" },
              ].map((stat) => (
                <div key={stat.label} className="text-center lg:text-start">
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
