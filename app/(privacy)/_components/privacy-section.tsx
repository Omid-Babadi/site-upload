"use client"

import { useRef } from "react"
import { useInView } from "@/hooks/use-in-view"
import { CheckCircle, Shield, Eye, Lock, FileText, Users, Database, Globe } from "lucide-react"

interface ContentItem {
  subtitle: string
  text: string
}

interface PrivacySectionProps {
  id: string
  number: string
  title: string
  content: ContentItem[]
  isLast?: boolean
}

// آیکون‌های مختلف برای هر بخش
const sectionIcons = {
  "01": Shield,
  "02": Database,
  "03": Eye,
  "04": Users,
  "05": Lock,
  "06": Globe,
  "07": FileText,
  "08": CheckCircle,
}

export function PrivacySection({ id, number, title, content, isLast }: PrivacySectionProps) {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { threshold: 0.1, once: true })

  const Icon = sectionIcons[number as keyof typeof sectionIcons] || FileText

  return (
    <section ref={ref} id={id} className={`py-16 relative ${!isLast ? "border-b border-cyan-200/50" : ""}`}>
      {/* Background Pattern */}
      <div className="absolute inset-0 pointer-events-none">
        <div className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b ${isInView ? 'from-cyan-500/30 via-cyan-400/50 to-cyan-300/30' : 'from-transparent'}`} />
        <div className="absolute left-0 top-1/2 w-4 h-4 bg-cyan-400 rounded-full -translate-x-1/2 -translate-y-1/2 opacity-30" />
      </div>

      <div
        className={`transition-all duration-700 pl-8 relative ${
          isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        {/* Section Header */}
        <div className="flex items-center gap-4 mb-10">
          <div className="relative flex-shrink-0">
            <div className="relative z-10 w-14 h-14 rounded-xl bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center shadow-lg shadow-cyan-500/25">
              <Icon className="h-6 w-6 text-white" />
              <span className="absolute -bottom-2 -right-2 text-xs font-bold bg-white text-cyan-600 rounded-full w-6 h-6 flex items-center justify-center border-2 border-cyan-100">
                {number}
              </span>
            </div>
            <div className="absolute -inset-4 bg-cyan-500/10 rounded-xl blur-md" />
          </div>
          
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground tracking-tight">
              <span className="bg-gradient-to-r from-cyan-600 to-cyan-500 bg-clip-text text-transparent">
                {title.split(" ")[0]}
              </span>
              {" " + title.split(" ").slice(1).join(" ")}
            </h2>
            <div className="flex items-center gap-2 mt-2">
              <span className="w-12 h-0.5 bg-gradient-to-r from-cyan-400 to-transparent rounded-full" />
              <span className="text-xs text-cyan-500 font-medium uppercase tracking-wider">
                {content.length} بخش
              </span>
            </div>
          </div>
        </div>

        {/* Content Items */}
        <div className="space-y-10 pl-8 border-r-2 border-dashed border-cyan-200/50">
          {content.map((item, index) => (
            <div
              key={index}
              className={`transition-all duration-700 relative ${
                isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
              style={{ transitionDelay: `${(index + 1) * 100}ms` }}
            >
              {/* Connecting Line */}
              <div className="absolute -left-8 top-6 bottom-6 w-0.5 bg-gradient-to-b from-cyan-300/50 via-cyan-400/30 to-transparent" />
              
              {/* Dot Indicator */}
              <div className="absolute -left-11 top-6 w-6 h-6 rounded-full bg-gradient-to-br from-white to-cyan-50 border-2 border-cyan-300 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
              </div>

              <div className="group relative">
                {/* Card Hover Effect */}
                <div className="absolute -inset-4 bg-gradient-to-r from-cyan-50/0 via-cyan-50/0 to-cyan-50/0 group-hover:from-cyan-50/30 group-hover:via-cyan-50/10 group-hover:to-transparent rounded-xl transition-all duration-300 pointer-events-none" />
                
                <div className="relative">
                  <h3 className="text-lg md:text-xl font-semibold text-foreground mb-4 flex items-center gap-3">
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-1 bg-gradient-to-r from-cyan-500 to-cyan-300 rounded-full group-hover:w-14 transition-all duration-300" />
                      <CheckCircle className="h-5 w-5 text-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                    <span className="group-hover:text-cyan-600 transition-colors duration-300">
                      {item.subtitle}
                    </span>
                  </h3>
                  
                  <p className="text-muted-foreground leading-relaxed pl-14 pr-6 py-2 rounded-lg group-hover:bg-cyan-50/50 transition-all duration-300">
                    {item.text}
                    <span className="inline-block ml-2 text-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Section Separator */}
        {!isLast && (
          <div className="mt-16 flex items-center justify-center gap-4">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-cyan-300 to-transparent rounded-full" />
            <div className="flex items-center gap-2 text-cyan-500">
              <span className="text-sm font-medium">بعدی</span>
              <svg className="w-4 h-4 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-cyan-300 to-transparent rounded-full" />
          </div>
        )}

        {/* Progress Indicator */}
        {!isLast && (
          <div className="mt-8">
            <div className="flex items-center justify-between text-xs text-cyan-600">
              <span>بخش {number}</span>
              <span>کامل شده</span>
            </div>
            <div className="mt-2 h-1 bg-cyan-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-cyan-400 to-cyan-500 rounded-full transition-all duration-1000"
                style={{ width: isInView ? '100%' : '0%' }}
              />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}