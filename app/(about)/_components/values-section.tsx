"use client"

import { motion } from "framer-motion"
import { Lightbulb, Users, Target, Zap } from "lucide-react"

const values = [
  {
    icon: Lightbulb,
    title: "نوآوری",
    description: "ما همواره فناوری‌ها و رویکردهای جدید را برای ارائه راهکارهای پیشرفته بررسی می‌کنیم.",
  },
  {
    icon: Users,
    title: "همکاری",
    description: "ما به‌عنوان یک تیم واحد با مشتریان خود کار می‌کنیم و ارتباطی شفاف و موفقیت مشترک را پرورش می‌دهیم.",
  },
  {
    icon: Target,
    title: "تعالی",
    description: "ما خود را به بالاترین استانداردها در هر آنچه ایجاد و ارائه می‌دهیم، متعهد می‌دانیم.",
  },
  {
    icon: Zap,
    title: "چابکی",
    description: "ما به‌سرعت با تغییرات سازگار می‌شویم و با اشتیاق از چالش‌های جدید استقبال می‌کنیم.",
  },
]

export function ValuesSection() {
  return (
    <section className="py-32 px-6 bg-black/[0.02]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-cyan-500 font-medium tracking-widest uppercase text-sm">ارزش‌های ما</span>
          <h2 className="text-4xl md:text-5xl font-bold text-black mt-4 tracking-tight">آنچه ما را به جلو می‌راند</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-8 bg-white rounded-2xl border border-black/5 hover:border-cyan-500/50 transition-all hover:shadow-lg hover:shadow-cyan-500/5"
            >
              <div className="w-14 h-14 bg-cyan-500/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-cyan-500 transition-colors">
                <value.icon className="w-7 h-7 text-cyan-500 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-semibold text-black mb-3">{value.title}</h3>
              <p className="text-black/60 leading-relaxed">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
