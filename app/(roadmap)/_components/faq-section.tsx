"use client"

import { useState } from "react"
import { ChevronDown, HelpCircle, MessageCircle } from "lucide-react"
import { cn } from "@/lib/utils"

interface FAQ {
  question: string
  answer: string
}

interface FAQSectionProps {
  faqs: FAQ[]
}

export function FAQSection({ faqs }: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className="mb-16">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Left side - Header */}
        <div className="md:w-72 flex-shrink-0">
          <div className="sticky top-8">
            <div className="w-14 h-14 bg-cyan-500/10 rounded-2xl flex items-center justify-center mb-4">
              <HelpCircle className="w-7 h-7 text-cyan-500" />
            </div>
            <h2 className="text-2xl font-bold text-black mb-2 text-right">سوالات متداول</h2>
            <p className="text-gray-500 text-sm leading-relaxed mb-6 text-right">
              پاسخ‌های سوالات متداول درباره این نقشه راه و مسیر یادگیری را بیابید.
            </p>

            <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-xl border border-gray-200">
              <MessageCircle className="w-5 h-5 text-cyan-500 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-black text-right">هنوز سوال دارید؟</p>
                <p className="text-xs text-gray-500 text-right">در جامعه ما بپرسید</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right side - FAQ items */}
        <div className="flex-1">
          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className={cn(
                  "border rounded-xl transition-all duration-200 overflow-hidden",
                  openIndex === index
                    ? "border-cyan-500 bg-cyan-500/5"
                    : "border-gray-200 bg-white hover:border-gray-300",
                )}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center justify-between gap-4 p-5 text-right"
                >
                  <div className="flex items-center gap-4">
                    <ChevronDown
                      className={cn(
                        "w-5 h-5 flex-shrink-0 transition-transform duration-200",
                        openIndex === index ? "rotate-180 text-cyan-500" : "text-gray-400",
                      )}
                    />
                    <span
                      className={cn(
                        "font-medium transition-colors",
                        openIndex === index ? "text-cyan-600" : "text-black",
                      )}
                    >
                      {faq.question}
                    </span>
                    <span
                      className={cn(
                        "w-8 h-8 rounded-lg flex items-center justify-center text-sm font-semibold flex-shrink-0 transition-colors",
                        openIndex === index ? "bg-cyan-500 text-white" : "bg-gray-100 text-gray-500",
                      )}
                    >
                      {index + 1}
                    </span>
                  </div>
                </button>

                <div
                  className={cn(
                    "grid transition-all duration-200",
                    openIndex === index ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                  )}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 pb-5 pr-[4.25rem]">
                      <p className="text-gray-500 leading-relaxed text-right">{faq.answer}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}