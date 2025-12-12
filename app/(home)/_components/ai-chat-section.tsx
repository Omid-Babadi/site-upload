"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button-color"
import { Textarea } from "@/components/ui/textarea"
import { Brain, Sparkles, Send, BookOpen, Code, Lightbulb } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

const suggestionMessages = [
  "از کجا برنامه‌نویسی را شروع کنم؟",
  "چطور می‌توانم فرانت‌اند دولوپر شوم؟",
  "بهترین منابع یادگیری React چیست؟",
  "نقشه‌راه DevOps شامل چه مراحلی است؟",
  "یادگیری پایتون چقدر زمان می‌برد؟",
]

export function AIChatSection() {
  const [currentSuggestion, setCurrentSuggestion] = useState(0)
  const [displayText, setDisplayText] = useState("")
  const [isTyping, setIsTyping] = useState(true)
  const [isFocused, setIsFocused] = useState(false)

  useEffect(() => {
    const message = suggestionMessages[currentSuggestion]
    let charIndex = 0
    setIsTyping(true)
    setDisplayText("")

    const typeInterval = setInterval(() => {
      if (charIndex < message.length) {
        setDisplayText(message.slice(0, charIndex + 1))
        charIndex++
      } else {
        clearInterval(typeInterval)
        setIsTyping(false)

        // Wait then delete and move to next
        setTimeout(() => {
          const deleteInterval = setInterval(() => {
            if (charIndex > 0) {
              charIndex--
              setDisplayText(message.slice(0, charIndex))
            } else {
              clearInterval(deleteInterval)
              setCurrentSuggestion((prev) => (prev + 1) % suggestionMessages.length)
            }
          }, 30)
        }, 2000)
      }
    }, 50)

    return () => clearInterval(typeInterval)
  }, [currentSuggestion])

  return (
    <section className="py-12 md:py-16 lg:py-24 px-4 sm:px-6 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-muted/30 to-transparent" />

      <div className="max-w-4xl mx-auto relative z-10">

        {/* Chat Interface */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          {/* Glow Effect - Responsive */}
          <div
            className={`absolute -inset-2 sm:-inset-3 md:-inset-4 bg-gradient-to-r from-emerald-500/20 via-emerald-500/10 to-emerald-500/20 rounded-xl sm:rounded-2xl md:rounded-3xl blur-xl md:blur-2xl transition-opacity duration-500 ${isFocused ? "opacity-100" : "opacity-0"}`}
          />

          <div
            className={`relative bg-card border-2 rounded-lg sm:rounded-xl md:rounded-2xl p-4 sm:p-5 md:p-6 shadow-xl md:shadow-2xl transition-all duration-300 ${isFocused ? "border-emerald-500/50" : "border-border"}`}
          >
            {/* Input Area */}
            <div className="relative mb-4">
              <Textarea
                placeholder=""
                className="min-h-[80px] sm:min-h-[90px] md:min-h-[100px] resize-none bg-transparent border-none text-foreground text-sm sm:text-base md:text-lg placeholder:text-muted-foreground focus:ring-0 focus:outline-none focus-visible:ring-0"
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
              />

              {/* Typing Suggestion Overlay */}
              <AnimatePresence>
                {!isFocused && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute top-0 left-0 p-2 sm:p-3 pointer-events-none"
                  >
                    <span className="text-sm sm:text-base md:text-lg text-muted-foreground/60">
                      {displayText}
                      <span
                        className={`inline-block w-0.5 h-4 sm:h-5 bg-emerald-500 ml-1 align-middle ${isTyping ? "animate-pulse" : ""}`}
                      />
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Bottom Bar - Responsive */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0">
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <Button 
                  variant="ghost" 
                  size="sm"
                  className="h-8 sm:h-9 rounded-full bg-muted hover:bg-muted/80 text-xs sm:text-sm px-3 sm:px-4 w-full sm:w-auto justify-start sm:justify-center"
                >
                  <Sparkles className="h-3 w-3 sm:h-4 sm:w-4 mr-2 text-cyan-500" />
                  <span className="truncate">مدل هوش مصنوعی دزِرا</span>
                </Button>
              </div>
              <div className="relative inline-block w-full sm:w-auto">
                <Button
                  variant="boost"
                  size="sm"
                  glow
                  className="rounded-full text-white text-xs sm:text-sm px-4 sm:px-6 w-full sm:w-auto"
                >
                <Send className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
                پرسیدن از هوش مصنوعی
              </Button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Quick Suggestions - Responsive */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-6 md:mt-8 flex flex-wrap gap-2 sm:gap-3 justify-center"
        >
          {[
            { icon: BookOpen, text: "مسیرهای یادگیری" },
            { icon: Code, text: "ایده‌ پروژه‌ها" },
            { icon: Lightbulb, text: "مشاوره شغلی" },
          ].map((item) => (
            <Button
              key={item.text}
              variant="outline"
              size="sm"
              className="rounded-full hover:bg-emerald-500/10 hover:border-emerald-500/50 hover:text-emerald-600 transition-colors bg-transparent text-xs sm:text-sm h-8 sm:h-9 px-3 sm:px-4"
            >
              <item.icon className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
              {item.text}
            </Button>
          ))}
        </motion.div>
      </div>
    </section>
  )
}