"use client"

import { motion } from "framer-motion"
import { BookOpen, Users, Trophy, Zap, Target, Rocket } from "lucide-react"
import { useState } from "react"

const bentoItems = [
  {
    title: "نقشه‌راه‌های ساختارمند",
    description: "مسیرهای یادگیری شفاف از سطح مبتدی تا حرفه‌ای؛ دقیقاً بدانید قدم بعدی چیست.",
    icon: Target,
    size: "large",
    image: "/learning-roadmap-visualization.jpg",
  },
  {
    title: "یادگیری مبتنی بر پروژه",
    description: "با ساخت پروژه‌های واقعی، مهارت‌هایتان را به پورتفولیو قابل ارائه تبدیل کنید.",
    icon: Rocket,
    size: "small",
    image: "/coding-project-portfolio.jpg",
  },
  {
    title: "جامعه فعال برنامه‌نویسان",
    description: "به جمع هزاران توسعه‌دهنده بپیوندید و همراه با دیگران رشد کنید.",
    icon: Users,
    size: "small",
    image: "/developer-community-collaboration.jpg",
  },
  {
    title: "ارزیابی و سنجش مهارت",
    description: "پیشرفت خود را با چالش‌ها و آزمون‌های هدفمند بسنجید و نقاط قوتتان را تقویت کنید.",
    icon: Trophy,
    size: "medium",
    image: "/skill-assessment-progress-chart.jpg",
  },
  {
    title: "راهنماهای تعاملی",
    description: "آموزش‌های مرحله‌به‌مرحله همراه با تمرین‌های عملی برای یادگیری عمیق‌تر.",
    icon: BookOpen,
    size: "medium",
    image: "/interactive-coding-tutorial.jpg",
  },
  {
    title: "بینش‌های هوشمند مبتنی بر AI",
    description: "پیشنهادهای شخصی‌سازی‌شده متناسب با سبک یادگیری و اهداف شما.",
    icon: Zap,
    size: "large",
    image: "/ai-recommendation-dashboard.jpg",
  },
]

export function BentoSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section className="py-24 px-6 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            هرچیزی که برای <span className="text-cyan-500">موفقیت</span> نیاز دارید
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            مجموعه‌ای کامل از ابزارها و منابع هوشمند که مسیر یادگیری شما را سریع‌تر، ساده‌تر و هدفمندتر می‌کند.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bentoItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`group relative bg-card border border-border rounded-3xl overflow-hidden hover:border-cyan-500/30 transition-all duration-500 ${
                item.size === "large" ? "lg:col-span-2" : ""
              }`}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Squared Grid Pattern Background */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {/* Main grid pattern */}
                <div 
                  className="absolute inset-0 opacity-[0.03] group-hover:opacity-[0.05] transition-opacity duration-500"
                  style={{
                    backgroundImage: `
                      linear-gradient(to right, rgb(56 189 248) 1px, transparent 1px),
                      linear-gradient(to bottom, rgb(56 189 248) 1px, transparent 1px)
                    `,
                    backgroundSize: '40px 40px',
                    maskImage: 'radial-gradient(circle at center, black, transparent 80%)',
                  }}
                />
                
                {/* Animated grid lines */}
                <div className="absolute inset-0">
                  {/* Vertical lines */}
                  {Array.from({ length: 20 }).map((_, i) => (
                    <div
                      key={`v-${i}`}
                      className="absolute top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent"
                      style={{ left: `${(i + 1) * 5}%` }}
                    />
                  ))}
                  
                  {/* Horizontal lines */}
                  {Array.from({ length: 20 }).map((_, i) => (
                    <div
                      key={`h-${i}`}
                      className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/5 to-transparent"
                      style={{ top: `${(i + 1) * 5}%` }}
                    />
                  ))}
                </div>
                
                {/* Dotted grid overlay */}
                <div className="absolute inset-0 opacity-10">
                  <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <pattern
                        id={`grid-dots-${index}`}
                        width="20"
                        height="20"
                        patternUnits="userSpaceOnUse"
                      >
                        <circle cx="1" cy="1" r="0.5" fill="rgb(56 189 248)" />
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill={`url(#grid-dots-${index})`} />
                  </svg>
                </div>
              </div>

              {/* Geometric shapes overlay on grid */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {/* Hexagon Shape */}
                <div className="absolute -top-12 -right-12 w-40 h-40 border border-cyan-300/40 rounded-lg transform rotate-12 shadow-lg shadow-cyan-500/10 backdrop-blur-sm" />
                
                {/* Triangle Shape */}
                <div className="absolute bottom-8 left-8 w-32 h-32">
                  <svg className="w-full h-full" viewBox="0 0 100 100">
                    <polygon
                      points="50,15 85,85 15,85"
                      fill="none"
                      stroke="rgb(56 189 248 / 0.3)"
                      strokeWidth="1.5"
                      className="drop-shadow-lg shadow-cyan-500/20"
                    />
                  </svg>
                </div>
                
                {/* Circle Shape */}
                <div className="absolute top-1/3 left-1/4 w-24 h-24 border border-cyan-400/30 rounded-full shadow-lg shadow-cyan-500/15" />
                
                {/* Diamond Shape */}
                <div className="absolute bottom-12 right-12 w-20 h-20 transform rotate-45 border border-cyan-300/40 shadow-lg shadow-cyan-500/10 backdrop-blur-sm" />
                
                {/* Plus Sign Shape */}
                <div className="absolute top-12 left-1/2 transform -translate-x-1/2">
                  <div className="relative w-16 h-16">
                    <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent transform -translate-y-1/2" />
                    <div className="absolute left-1/2 top-0 w-0.5 h-full bg-gradient-to-b from-transparent via-cyan-400/30 to-transparent transform -translate-x-1/2" />
                  </div>
                </div>
                
                {/* Grid intersection highlights */}
                <div className="absolute top-1/4 left-1/3 w-2 h-2 bg-cyan-500/30 rounded-full animate-pulse" />
                <div className="absolute top-1/2 right-1/4 w-1.5 h-1.5 bg-cyan-400/40 rounded-full" />
                <div className="absolute bottom-1/3 left-1/2 w-1 h-1 bg-cyan-500/50 rounded-full" />
              </div>

              {/* Animated gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Interactive grid effect on hover */}
              <div className="absolute inset-0 overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                {/* Animated grid lines on hover */}
                <motion.div
                  className="absolute inset-0"
                  initial={false}
                  animate={{
                    backgroundPosition: ["0% 0%", "100% 100%"],
                  }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  style={{
                    backgroundImage: `
                      linear-gradient(90deg, transparent 95%, rgb(56 189 248 / 0.1) 100%),
                      linear-gradient(0deg, transparent 95%, rgb(56 189 248 / 0.1) 100%)
                    `,
                    backgroundSize: '50px 50px',
                  }}
                />
              </div>

              <div className="relative p-8 z-10">
                {/* Icon with geometric shape background */}
                <div className="relative inline-flex items-center justify-center mb-4">
                  <div className="absolute w-16 h-16 border border-cyan-400/20 rounded-2xl transform rotate-6 group-hover:rotate-12 transition-transform duration-300" />
                  <div className="absolute w-16 h-16 border border-cyan-300/30 rounded-xl transform -rotate-6 group-hover:-rotate-12 transition-transform duration-300" />
                  <div className="relative w-12 h-12 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-cyan-500/20">
                    <item.icon className="h-6 w-6 text-cyan-500" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-foreground mb-2 relative">
                  {item.title}
                  {/* Underline with geometric effect */}
                  <span className="absolute -bottom-1 left-0 w-0 group-hover:w-full h-0.5 bg-gradient-to-r from-cyan-500 to-transparent transition-all duration-300" />
                </h3>
                <p className="text-muted-foreground mb-6 relative z-10">{item.description}</p>

                {/* Image with geometric frame */}
                <div className="relative">
                  {/* Geometric frame around image */}
                  <div className="absolute -inset-2 border border-cyan-400/20 rounded-2xl transform rotate-1 group-hover:rotate-2 transition-transform duration-300" />
                  <div className="absolute -inset-2 border border-cyan-300/30 rounded-2xl transform -rotate-1 group-hover:-rotate-2 transition-transform duration-300" />
                  
                  <div className="relative h-48 rounded-xl overflow-hidden bg-gradient-to-br from-cyan-500/5 to-blue-500/5">
                    {/* Grid pattern overlay on image */}
                    <div className="absolute inset-0 z-10 opacity-10">
                      <div className="absolute inset-0"
                        style={{
                          backgroundImage: `
                            linear-gradient(to right, rgb(56 189 248) 1px, transparent 1px),
                            linear-gradient(to bottom, rgb(56 189 248) 1px, transparent 1px)
                          `,
                          backgroundSize: '20px 20px',
                        }}
                      />
                    </div>
                    
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 relative z-0"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/30 via-transparent to-transparent z-5" />
                    
                    {/* Geometric overlay on image */}
                    <div className="absolute inset-0 opacity-20 z-10">
                      <div className="absolute top-4 right-4 w-8 h-8 border border-cyan-400/50 rounded-full" />
                      <div className="absolute bottom-4 left-4 w-6 h-6 border border-cyan-300/50 transform rotate-45" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Animated geometric shape on hover */}
              {hoveredIndex === index && (
                <>
                  <motion.div
                    className="absolute -top-4 -right-4 w-8 h-8 border border-cyan-500/40 rounded-full"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                  />
                  <motion.div
                    className="absolute -bottom-4 -left-4 w-6 h-6 border border-cyan-400/40 transform rotate-45"
                    initial={{ scale: 0, opacity: 0, rotate: 0 }}
                    animate={{ scale: 1, opacity: 1, rotate: 45 }}
                    exit={{ scale: 0, opacity: 0, rotate: 0 }}
                  />
                </>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}