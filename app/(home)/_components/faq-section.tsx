"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Plus, Minus } from "lucide-react"

const faqs = [
  {
    question: "آیا Dezera Academy واقعاً رایگان است؟",
    answer:
      "بله! مسیرهای یادگیری، نقشه‌راه‌ها و راهنماهای اصلی کاملاً رایگان هستند. ما باور داریم آموزش باکیفیت باید برای همه در دسترس باشد. امکانات حرفه‌ای‌تر و خدمات پیشرفته به‌صورت اشتراکی ارائه می‌شوند.",
  },
  {
    question: "نقشه‌راه‌ها چگونه ساخته می‌شوند؟",
    answer:
      "نقشه‌راه‌ها توسط متخصصان صنعت و براساس بازخورد جامعه کاربری توسعه داده می‌شوند. این محتوا به‌طور مداوم با تغییرات دنیای تکنولوژی و نیاز بازار کار به‌روزرسانی می‌شود.",
  },
  {
    question: "بعد از تکمیل نقشه‌راه گواهی دریافت می‌کنم؟",
    answer:
      "بله! پس از تکمیل نقشه‌راه و قبولی در ارزیابی مهارت، یک گواهی معتبر دریافت می‌کنید که می‌توانید در لینکدین یا رزومه خود قرار دهید.",
  },
  {
    question: "طی کردن یک نقشه‌راه چقدر زمان می‌برد؟",
    answer:
      "بسته به مسیر و سرعت یادگیری شما متفاوت است. اکثر کاربران با روزی ۱ تا ۲ ساعت تمرین، مسیرهای مقدماتی را طی ۳ تا ۶ ماه کامل می‌کنند. تخمین زمان موردنیاز برای هر مسیر در صفحه آن درج شده است.",
  },
  {
    question: "اگر در طول مسیر گیر کنم، کمک دریافت می‌کنم؟",
    answer:
      "بله! دستیار هوش مصنوعی به‌صورت ۲۴/۷ پاسخگوی سوالات شماست. همچنین می‌توانید به جامعه فعال ما در دیسکورد بپیوندید و از تجربه توسعه‌دهندگان دیگر کمک بگیرید.",
  },
  {
    question: "آیا مهارت‌هایی که آموزش می‌دهید واقعاً در بازار کار کاربرد دارند؟",
    answer:
      "کاملاً! تمام نقشه‌راه‌ها بر اساس نیاز واقعی بازار کار، آگهی‌های استخدام و نظر متخصصان طراحی می‌شوند. ما به‌طور مرتب محتوا را با استانداردهای روز شرکت‌ها هم‌سو می‌کنیم.",
  },
]

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            پرسش‌های پرتکرار <span className="text-cyan-500">Dezera</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            هر آنچه برای شروع مسیر یادگیری در Dezera Academy نیاز دارید.
          </p>
        </motion.div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="border border-border rounded-2xl overflow-hidden bg-card hover:shadow-lg transition-shadow"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className="font-semibold text-foreground pr-8">{faq.question}</span>
                <div
                  className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${openIndex === index ? "bg-cyan-500 text-white" : "bg-muted text-muted-foreground"}`}
                >
                  {openIndex === index ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                </div>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6 text-muted-foreground">{faq.answer}</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-muted-foreground">
            هنوز سوالی دارید؟{" "}
            <a href="#" className="text-cyan-500 font-medium hover:underline">
              با تیم پشتیبانی ما در ارتباط باشید
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
