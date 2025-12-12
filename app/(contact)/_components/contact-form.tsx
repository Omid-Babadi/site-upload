"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Send, Check, Loader2 } from "lucide-react"

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  if (isSubmitted) {
    return (
      <motion.div
        id="contact-form"
        className="flex flex-col items-center justify-center min-h-[500px] text-center"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
      >
        <motion.div
          className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-6"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
        >
          <Check className="w-10 h-10 text-primary" />
        </motion.div>
        <h3 className="text-2xl font-bold text-foreground mb-2">پیام ارسال شد!</h3>
        <p className="text-muted-foreground max-w-sm">
          از تماس شما متشکریم. ظرف ۲۴ ساعت آینده با شما تماس خواهیم گرفت.
        </p>
        <Button variant="outline" className="mt-8 bg-transparent" onClick={() => setIsSubmitted(false)}>
          ارسال پیام دیگر
        </Button>
      </motion.div>
    )
  }

  return (
    <motion.div
      id="contact-form"
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div className="mb-10">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">برای ما پیام بفرستید</h2>
        <p className="text-muted-foreground">فرم زیر را پر کنید و ما در سریع‌ترین زمان ممکن با شما تماس خواهیم گرفت.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="firstName" className="text-foreground font-medium">
              نام
            </Label>
            <Input
              id="firstName"
              name="firstName"
              placeholder="علی"
              required
              className="h-12 bg-muted/50 border-border focus:border-primary focus:ring-primary transition-colors"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="lastName" className="text-foreground font-medium">
              نام خانوادگی
            </Label>
            <Input
              id="lastName"
              name="lastName"
              placeholder="احمدی"
              required
              className="h-12 bg-muted/50 border-border focus:border-primary focus:ring-primary transition-colors"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="email" className="text-foreground font-medium">
            آدرس ایمیل
          </Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="ali@example.com"
            required
            className="h-12 bg-muted/50 border-border focus:border-primary focus:ring-primary transition-colors"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="subject" className="text-foreground font-medium">
            موضوع
          </Label>
          <Input
            id="subject"
            name="subject"
            placeholder="چگونه می‌توانیم به شما کمک کنیم؟"
            required
            className="h-12 bg-muted/50 border-border focus:border-primary focus:ring-primary transition-colors"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="message" className="text-foreground font-medium">
            پیام
          </Label>
          <Textarea
            id="message"
            name="message"
            placeholder="جزئیات بیشتری درباره درخواست خود بنویسید..."
            required
            rows={6}
            className="bg-muted/50 border-border focus:border-primary focus:ring-primary transition-colors resize-none"
          />
        </div>

        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full h-14 text-base font-semibold bg-foreground text-background hover:bg-foreground/90 transition-all group"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              در حال ارسال...
            </>
          ) : (
            <>
              ارسال پیام
              <Send className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </Button>
      </form>
    </motion.div>
  )
}
