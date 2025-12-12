"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

const faqs = [
  {
    question: "زمان پاسخ‌گویی معمول شما چقدر است؟",
    answer:
      "ما تلاش می‌کنیم در روزهای کاری ظرف ۲۴ ساعت به تمام درخواست‌ها پاسخ دهیم. برای موارد فوری، لطفاً در پیام خود به این موضوع اشاره کنید تا درخواست شما را در اولویت قرار دهیم.",
  },
  {
    question: "آیا خارج از ساعات کاری پشتیبانی ارائه می‌دهید؟",
    answer:
      "ساعات استاندارد پشتیبانی ما از دوشنبه تا جمعه، از ساعت ۹ صبح تا ۶ عصر است. با این حال، برای مشتریان سازمانی بسته‌های پشتیبانی ویژه ۲۴ ساعته در ۷ روز هفته ارائه می‌دهیم.",
  },
  {
    question: "آیا می‌توانم یک تماس تصویری برنامه‌ریزی کنم؟",
    answer:
      "پس از ارسال درخواست شما، تیم ما در صورت نیاز با زمان‌های در دسترس برای مشاوره ویدیویی با شما تماس خواهد گرفت.",
  },
  {
    question: "چه اطلاعاتی باید در پیام خود وارد کنم؟",
    answer:
      "لطفاً نام خود، نام شرکت (در صورت وجود)، موضوع درخواست و هرگونه جزئیات مرتبطی که به ما کمک می‌کند نیازهای شما را بهتر درک کنیم، وارد نمایید.",
  },
]

export function ContactFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="py-16 md:py-24 px-4 md:px-8 lg:px-16 bg-zinc-50">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-cyan-500 text-sm font-medium tracking-widest uppercase">سوالات متداول</span>
          <h2 className="text-3xl md:text-4xl font-bold text-black mt-3">پرسش‌های متداول</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl border border-zinc-200 overflow-hidden transition-all duration-300"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className="font-semibold text-black pr-4">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-cyan-500 transition-transform duration-300 flex-shrink-0 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? "max-h-48" : "max-h-0"
                }`}
              >
                <p className="px-6 pb-6 text-zinc-600 leading-relaxed">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
