"use client"

import { motion } from "framer-motion"

export function MissionSection() {
  return (
    <section id="mission" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-cyan-500 font-medium tracking-widest uppercase text-sm">ماموریت ما</span>
            <h2 className="text-4xl md:text-5xl font-bold text-black mt-4 mb-6 tracking-tight">
              توانمندسازی کسب‌وکارها از طریق نوآوری
            </h2>
            <div className="space-y-4 text-black/70 leading-relaxed">
              <p>
                ما باور داریم که طراحی و فناوری عالی می‌توانند نحوه ارتباط کسب‌وکارها با مخاطبان خود را متحول کنند. ماموریت ما خلق
                تجربه‌های دیجیتالی است که نه‌تنها زیبا، بلکه کاربردی و تاثیرگذار نیز باشند.
              </p>
              <p>
                از زمان تاسیس، همواره متعهد بوده‌ایم مرزهای ممکن را در طراحی و توسعه دیجیتال جابه‌جا کنیم. ما از نزدیک با مشتریان خود
                همکاری می‌کنیم تا چالش‌های منحصربه‌فرد آن‌ها را درک کرده و راهکارهایی ارائه دهیم که فراتر از انتظارات باشد.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square bg-black/5 rounded-3xl overflow-hidden relative">
              <img
                src="/modern-office-workspace-with-team-collaboration.jpg"
                alt="همکاری تیم ما در فضای اداری مدرن"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-cyan-500 text-white p-6 rounded-2xl">
              <p className="text-3xl font-bold">۲۰۱۲</p>
              <p className="text-sm opacity-90">تاسیس</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
