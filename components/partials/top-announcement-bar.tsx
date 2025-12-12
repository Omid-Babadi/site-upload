"use client"

import { useState, useEffect } from "react"
import { X } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

const messages = [
  "✨ با نقشه‌راه‌های هوشمند Dezera آینده شغلی‌ات را بساز!",
  "🚀 هوش مصنوعی ما برایت دوره کامل می‌سازد—فقط سطحت را بگو!",
  "🔥 هر روز فقط 20 دقیقه تمرین کن و مهارتت را چند برابر کن!",
  "🎯 با کوئیزهای تطبیقی دقیقا بفهم در چه سطحی هستی!",
  "📚 کتابخانه شخصی‌ات را بساز و پیشرفتت را لحظه‌به‌لحظه ببین!",
]

export function TopAnnouncementBar() {
  const [visible, setVisible] = useState(true)
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % messages.length)
    }, 3500)

    return () => clearInterval(interval)
  }, [])

  if (!visible) return null

  return (
    <div className="w-full bg-black text-white text-sm py-2 px-4 flex items-center justify-center relative">
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="text-center"
        >
          {messages[index]}
        </motion.span>
      </AnimatePresence>

      {/* Close Button */}
      <button
        onClick={() => setVisible(false)}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-white/60 hover:text-white transition"
        aria-label="Close announcement bar"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  )
}
