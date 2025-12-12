"use client"

import { motion } from "framer-motion"
import { Mail, Phone, MapPin, Clock, ArrowUpRight } from "lucide-react"

const contactDetails = [
  {
    icon: Mail,
    label: "ایمیل",
    value: "hello@company.com",
    href: "mailto:hello@company.com",
    description: "ظرف ۲۴ ساعت پاسخ خواهیم داد",
  },
  {
    icon: Phone,
    label: "تلفن",
    value: "+1 (555) 123-4567",
    href: "tel:+15551234567",
    description: "دوشنبه تا جمعه از ساعت ۹ تا ۱۸",
  },
  {
    icon: MapPin,
    label: "دفتر",
    value: "خیابان Innovation شماره 123",
    href: "https://maps.google.com",
    description: "سان‌فرانسیسکو، کالیفرنیا 94102",
  },
  {
    icon: Clock,
    label: "ساعات کاری",
    value: "۹:۰۰ تا ۱۸:۰۰",
    href: null,
    description: "دوشنبه تا جمعه (PST)",
  },
]

const socialLinks = [
  { name: "توییتر", href: "#", handle: "@company" },
  { name: "لینکدین", href: "#", handle: "/company" },
  { name: "اینستاگرام", href: "#", handle: "@company" },
]

export function ContactInfo() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="lg:pl-12"
    >
      <div className="mb-10">
        <h2 className="text-3xl md:text-4xl font-bold text-black mb-4">اطلاعات تماس</h2>
        <p className="text-zinc-600">ترجیح می‌دهید مستقیم تماس بگیرید؟ در اینجا تمام راه‌های ارتباط با ما آمده است.</p>
      </div>

      <div className="space-y-6 mb-12">
        {contactDetails.map((item, index) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            {item.href ? (
              <a
                href={item.href}
                className="group flex items-start gap-4 p-4 rounded-xl hover:bg-zinc-50 transition-colors"
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-cyan-500/10 flex items-center justify-center group-hover:bg-cyan-500/20 transition-colors">
                  <item.icon className="w-5 h-5 text-cyan-500" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-zinc-500 mb-0.5">{item.label}</p>
                  <p className="text-lg font-semibold text-black group-hover:text-cyan-500 transition-colors flex items-center gap-1">
                    {item.value}
                    <ArrowUpRight className="w-4 h-4 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                  </p>
                  <p className="text-sm text-zinc-500">{item.description}</p>
                </div>
              </a>
            ) : (
              <div className="flex items-start gap-4 p-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-cyan-500/10 flex items-center justify-center">
                  <item.icon className="w-5 h-5 text-cyan-500" />
                </div>
                <div>
                  <p className="text-sm text-zinc-500 mb-0.5">{item.label}</p>
                  <p className="text-lg font-semibold text-black">{item.value}</p>
                  <p className="text-sm text-zinc-500">{item.description}</p>
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Social Links */}
      <div className="border-t border-zinc-200 pt-8">
        <h3 className="text-sm font-semibold text-black mb-4 uppercase tracking-wider">ما را دنبال کنید</h3>
        <div className="flex flex-wrap gap-3">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.href}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-200 text-sm text-zinc-600 hover:border-cyan-500 hover:text-cyan-500 transition-colors"
            >
              {social.name}
              <span className="text-zinc-400">{social.handle}</span>
            </a>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
