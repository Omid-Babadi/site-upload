"use client"

import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"

const courses = [
  { name: "مبانی JavaScript", icon: "🟨", learners: "140K", level: "Beginner" },
  { name: "مقدمات Python", icon: "🐍", learners: "110K", level: "Beginner" },
  { name: "تسلط بر React", icon: "⚛️", learners: "95K", level: "Intermediate" },
  { name: "Node.js برای بک‌اند", icon: "💚", learners: "72K", level: "Intermediate" },
  { name: "مرجع کامل TypeScript", icon: "🔷", learners: "60K", level: "Intermediate" },
  { name: "برنامه‌نویسی Go", icon: "🔵", learners: "38K", level: "Advanced" },
  { name: "برنامه‌نویسی سیستمی Rust", icon: "🦀", learners: "30K", level: "Advanced" },
  { name: "Docker برای توسعه‌دهندگان", icon: "🐳", learners: "50K", level: "Intermediate" },
  { name: "مسیر حرفه‌ای Kubernetes", icon: "☸️", learners: "28K", level: "Advanced" },
  { name: "مهندس ابری AWS", icon: "☁️", learners: "48K", level: "Intermediate" },
]

export function CoursesSection() {
  return (
    <section id="courses" className="py-24 px-6 bg-muted/30">
      <div className="max-w-7xl mx-auto">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            محبوب‌ترین <span className="text-cyan-500">مسیرهای یادگیری</span> حوزه فناوری
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            مهارت‌های خود را با پرتقاضاترین و قابل‌اعتمادترین مسیرهای یادگیری صنعت ارتقا دهید.
          </p>
        </motion.div>

        {/* Courses Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {courses.map((course, index) => (
            <motion.div
              key={course.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group relative bg-card border border-border rounded-2xl p-6 cursor-pointer hover:border-cyan-500/50 hover:shadow-xl transition-all duration-300 overflow-hidden"
            >
              {/* Cyan Squared Pattern Background */}
              <div className="absolute inset-0 pointer-events-none opacity-[0.03]">
                <div 
                  className="absolute inset-0"
                  style={{
                    backgroundImage: `
                      linear-gradient(to right, rgb(6 182 212) 1px, transparent 1px),
                      linear-gradient(to bottom, rgb(6 182 212) 1px, transparent 1px)
                    `,
                    backgroundSize: '30px 30px',
                  }}
                />
              </div>

              {/* Different Style Geometric Shapes (No hover animations) */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {/* Cross Shape */}
                <div className="absolute top-2 left-2 w-10 h-10">
                  <div className="absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-cyan-500/20 to-cyan-500/10 transform -translate-y-1/2 rounded-full shadow-sm shadow-cyan-500/10" />
                  <div className="absolute left-1/2 top-0 w-0.5 h-full bg-gradient-to-b from-cyan-500/20 to-cyan-500/10 transform -translate-x-1/2 rounded-full shadow-sm shadow-cyan-500/10" />
                </div>
                
                {/* Corner Triangle */}
                <div className="absolute top-0 right-0 w-16 h-16">
                  <svg className="w-full h-full" viewBox="0 0 50 50">
                    <polygon
                      points="0,0 50,0 0,50"
                      fill="none"
                      stroke="rgb(6 182 212 / 0.15)"
                      strokeWidth="1"
                      strokeDasharray="2 2"
                      className="drop-shadow-sm shadow-cyan-500/20"
                    />
                  </svg>
                </div>
                
                {/* Small Circles Pattern */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
                  <div className="flex gap-1">
                    <div className="w-1 h-1 bg-cyan-500/20 rounded-full shadow-sm shadow-cyan-500/20" />
                    <div className="w-1.5 h-1.5 bg-cyan-500/25 rounded-full shadow-sm shadow-cyan-500/20" />
                    <div className="w-1 h-1 bg-cyan-500/20 rounded-full shadow-sm shadow-cyan-500/20" />
                  </div>
                </div>
                
                {/* Half Circle Arc */}
                <div className="absolute bottom-0 right-4">
                  <svg className="w-12 h-12" viewBox="0 0 50 50">
                    <path
                      d="M10,40 Q25,10 40,40"
                      fill="none"
                      stroke="rgb(6 182 212 / 0.1)"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      className="shadow-sm shadow-cyan-500/15"
                    />
                  </svg>
                </div>
                
                {/* Square Grid Cluster */}
                <div className="absolute top-1/3 right-1/4">
                  <div className="relative">
                    <div className="w-6 h-6 border border-cyan-500/15 rounded transform rotate-45 shadow-sm shadow-cyan-500/10" />
                    <div className="absolute top-1/2 left-1/2 w-3 h-3 border border-cyan-500/20 rounded transform -rotate-45 -translate-x-1/2 -translate-y-1/2 shadow-sm shadow-cyan-500/10" />
                  </div>
                </div>
                
                {/* Parallel Lines */}
                <div className="absolute bottom-8 left-8">
                  <div className="space-y-1">
                    <div className="w-8 h-0.5 bg-gradient-to-r from-cyan-500/15 to-transparent rounded-full shadow-sm shadow-cyan-500/10" />
                    <div className="w-6 h-0.5 bg-gradient-to-r from-cyan-500/20 to-transparent rounded-full shadow-sm shadow-cyan-500/10" />
                    <div className="w-4 h-0.5 bg-gradient-to-r from-cyan-500/15 to-transparent rounded-full shadow-sm shadow-cyan-500/10" />
                  </div>
                </div>
                
                {/* Dotted Line */}
                <div className="absolute top-8 right-8">
                  <div className="flex gap-0.5">
                    {[...Array(4)].map((_, i) => (
                      <div 
                        key={i}
                        className="w-1 h-1 bg-cyan-500/20 rounded-full shadow-sm shadow-cyan-500/10"
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Content Container with z-index */}
              <div className="relative z-10">
                {/* Icon */}
                <div className="text-4xl mb-4">{course.icon}</div>

                {/* Name */}
                <h3 className="font-semibold text-foreground mb-1">{course.name}</h3>

                {/* Stats */}
                <p className="text-sm text-muted-foreground">{course.learners} دانشجو</p>

                {/* Level Badge */}
                <span
                  className={`inline-block mt-3 text-xs px-2 py-1 rounded-full ${
                    course.level === "Beginner"
                      ? "bg-cyan-500/10 text-cyan-600 border border-cyan-500/20"
                      : course.level === "Intermediate"
                        ? "bg-blue-500/10 text-blue-600 border border-blue-500/20"
                        : "bg-indigo-500/10 text-indigo-600 border border-indigo-500/20"
                  } shadow-sm`}
                >
                  {course.level === "Beginner"
                    ? "مبتدی"
                    : course.level === "Intermediate"
                      ? "متوسط"
                      : "پیشرفته"}
                </span>

                {/* Hover Arrow */}
                <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowRight className="h-5 w-5 text-cyan-500 shadow-md" />
                </div>
              </div>

              {/* Subtle Cyan Border Glow on Hover */}
              <div className="absolute inset-0 border-2 border-transparent rounded-2xl group-hover:border-cyan-500/20 transition-all duration-300 pointer-events-none" />
              
              {/* Shadow Enhancement */}
              <div className="absolute inset-0 rounded-2xl shadow-sm shadow-cyan-500/5 group-hover:shadow-lg group-hover:shadow-cyan-500/10 transition-all duration-300 pointer-events-none" />
            </motion.div>
          ))}
        </div>

        {/* View All Link */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a
            href="#"
            className="inline-flex items-center gap-2 text-foreground font-medium hover:text-cyan-500 transition-colors group"
          >
            مشاهده همه مسیرهای یادگیری
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}