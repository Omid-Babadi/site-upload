"use client"

import { motion } from "framer-motion"
import { Linkedin, Twitter } from "lucide-react"

const team = [
  {
    name: "Sarah Chen",
    role: "مدیرعامل و بنیان‌گذار",
    image: "/professional-ceo-portrait.png",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "Marcus Johnson",
    role: "مدیر ارشد فناوری",
    image: "/professional-cto-portrait.png",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "Emily Rodriguez",
    role: "مدیر طراحی",
    image: "/professional-woman-designer.png",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "David Kim",
    role: "مدیر مهندسی",
    image: "/professional-engineer.png",
    linkedin: "#",
    twitter: "#",
  },
]

export function TeamSection() {
  return (
    <section className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-cyan-500 font-medium tracking-widest uppercase text-sm">تیم ما</span>
          <h2 className="text-4xl md:text-5xl font-bold text-black mt-4 tracking-tight">
            با افراد پشت این جادو آشنا شوید
          </h2>
          <p className="text-black/60 mt-4 max-w-2xl mx-auto">
            تیم متنوع ما متخصصانی از زمینه‌های مختلف را گرد هم آورده است که با اشتیاق مشترک برای خلق تجربه‌های
            دیجیتال استثنایی متحد شده‌اند.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-2xl mb-4">
                <img
                  src={member.image || "/placeholder.svg"}
                  alt={`${member.name}، ${member.role}`}
                  className="w-full aspect-[3/4] object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-4 left-4 right-4 flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity translate-y-4 group-hover:translate-y-0">
                  <a
                    href={member.linkedin}
                    className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-cyan-500 hover:text-white transition-colors"
                    aria-label={`پروفایل لینکدین ${member.name}`}
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a
                    href={member.twitter}
                    className="w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-cyan-500 hover:text-white transition-colors"
                    aria-label={`پروفایل توییتر ${member.name}`}
                  >
                    <Twitter className="w-5 h-5" />
                  </a>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-black">{member.name}</h3>
              <p className="text-cyan-500 text-sm font-medium">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
