"use client"

import { motion } from "framer-motion"

const milestones = [
  {
    year: "2012",
    title: "تأسیس شرکت",
    description: "شروع کار با تیم کوچکی متشکل از ۳ برنامه‌نویس مشتاق در یک گاراژ.",
  },
  {
    year: "2015",
    title: "اولین مشتری بزرگ",
    description: "بستن قرارداد با اولین مشتری از لیست Fortune 500، نقطه عطفی مهم.",
  },
  {
    year: "2018",
    title: "گسترش جهانی",
    description: "افتتاح دفاتر در لندن و سنگاپور برای خدمت‌رسانی به مشتریان جهانی.",
  },
  {
    year: "2021",
    title: "صدمین پروژه",
    description: "جشن تکمیل صدمین پروژه موفق ما.",
  },
  {
    year: "2024",
    title: "شناخت در صنعت",
    description: "برنده چندین جایزه برای نوآوری و برتری در طراحی.",
  },
]

export function TimelineSection() {
  return (
    <section className="py-32 px-6 bg-black/[0.02]">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-cyan-500 font-medium tracking-widest uppercase text-sm">مسیر ما</span>
          <h2 className="text-4xl md:text-5xl font-bold text-black mt-4 tracking-tight">
            نقاط عطفی که ما را شکل دادند
          </h2>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-black/10 transform md:-translate-x-1/2" />

          {milestones.map((milestone, index) => (
            <motion.div
              key={milestone.year}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative flex items-center mb-12 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
            >
              {/* Timeline dot */}
              <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-cyan-500 rounded-full transform md:-translate-x-1/2 z-10" />

              {/* Content */}
              <div className={`ml-8 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                <span className="text-cyan-500 font-bold text-lg">{milestone.year}</span>
                <h3 className="text-xl font-semibold text-black mt-1">{milestone.title}</h3>
                <p className="text-black/60 mt-2">{milestone.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
