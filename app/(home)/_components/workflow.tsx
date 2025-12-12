"use client"

import { useEffect, useState, useRef } from "react"
import ImageComponent from "@/app/(home)/_components/image-panel"

const syntaxColors = {
  keyword: "text-[#C586C0]", // purple-pink for keywords
  function: "text-[#DCDCAA]", // yellow for functions
  string: "text-[#CE9178]", // orange for strings
  number: "text-[#B5CEA8]", // light green for numbers
  comment: "text-[#6A9955]", // green for comments
  variable: "text-[#9CDCFE]", // light blue for variables
  type: "text-[#4EC9B0]", // teal for types
  property: "text-[#9CDCFE]", // light blue for properties
  operator: "text-[#D4D4D4]", // white for operators
  bracket: "text-[#FFD700]", // gold for brackets
  tag: "text-[#569CD6]", // blue for tags/keywords
  plain: "text-[#D4D4D4]", // default text
}

const codeLines = [
  { tokens: [{ text: "// Mountain Summit Application", color: "comment" }] },
  { tokens: [{ text: "", color: "plain" }] },
  {
    tokens: [
      { text: "import", color: "keyword" },
      { text: " { ", color: "plain" },
      { text: "Mountain", color: "type" },
      { text: ", ", color: "plain" },
      { text: "Summit", color: "type" },
      { text: " } ", color: "plain" },
      { text: "from", color: "keyword" },
      { text: " ", color: "plain" },
      { text: "'@wilderness/core'", color: "string" },
    ],
  },
  {
    tokens: [
      { text: "import", color: "keyword" },
      { text: " { ", color: "plain" },
      { text: "useElevation", color: "function" },
      { text: " } ", color: "plain" },
      { text: "from", color: "keyword" },
      { text: " ", color: "plain" },
      { text: "'./hooks'", color: "string" },
    ],
  },
  { tokens: [{ text: "", color: "plain" }] },
  {
    tokens: [
      { text: "interface", color: "keyword" },
      { text: " ", color: "plain" },
      { text: "PeakConfig", color: "type" },
      { text: " {", color: "plain" },
    ],
  },
  {
    tokens: [
      { text: "  altitude", color: "property" },
      { text: ": ", color: "plain" },
      { text: "number", color: "type" },
    ],
  },
  {
    tokens: [
      { text: "  name", color: "property" },
      { text: ": ", color: "plain" },
      { text: "string", color: "type" },
    ],
  },
  {
    tokens: [
      { text: "  coordinates", color: "property" },
      { text: ": ", color: "plain" },
      { text: "[", color: "bracket" },
      { text: "number", color: "type" },
      { text: ", ", color: "plain" },
      { text: "number", color: "type" },
      { text: "]", color: "bracket" },
    ],
  },
  { tokens: [{ text: "}", color: "plain" }] },
  { tokens: [{ text: "", color: "plain" }] },
  {
    tokens: [
      { text: "const", color: "keyword" },
      { text: " ", color: "plain" },
      { text: "summit", color: "variable" },
      { text: ": ", color: "plain" },
      { text: "PeakConfig", color: "type" },
      { text: " = {", color: "plain" },
    ],
  },
  {
    tokens: [
      { text: "  altitude", color: "property" },
      { text: ": ", color: "plain" },
      { text: "8849", color: "number" },
      { text: ",", color: "plain" },
    ],
  },
  {
    tokens: [
      { text: "  name", color: "property" },
      { text: ": ", color: "plain" },
      { text: '"Everest"', color: "string" },
      { text: ",", color: "plain" },
    ],
  },
  {
    tokens: [
      { text: "  coordinates", color: "property" },
      { text: ": ", color: "plain" },
      { text: "[", color: "bracket" },
      { text: "27.9881", color: "number" },
      { text: ", ", color: "plain" },
      { text: "86.9250", color: "number" },
      { text: "]", color: "bracket" },
    ],
  },
  { tokens: [{ text: "}", color: "plain" }] },
  { tokens: [{ text: "", color: "plain" }] },
  {
    tokens: [
      { text: "export", color: "keyword" },
      { text: " ", color: "plain" },
      { text: "function", color: "keyword" },
      { text: " ", color: "plain" },
      { text: "climbMountain", color: "function" },
      { text: "(", color: "bracket" },
      { text: "peak", color: "variable" },
      { text: ": ", color: "plain" },
      { text: "PeakConfig", color: "type" },
      { text: ")", color: "bracket" },
      { text: " {", color: "plain" },
    ],
  },
  {
    tokens: [
      { text: "  const", color: "keyword" },
      { text: " ", color: "plain" },
      { text: "elevation", color: "variable" },
      { text: " = ", color: "plain" },
      { text: "useElevation", color: "function" },
      { text: "(", color: "bracket" },
      { text: "peak", color: "variable" },
      { text: ".", color: "plain" },
      { text: "altitude", color: "property" },
      { text: ")", color: "bracket" },
    ],
  },
  { tokens: [{ text: "", color: "plain" }] },
  {
    tokens: [
      { text: "  return", color: "keyword" },
      { text: " ", color: "plain" },
      { text: "new", color: "keyword" },
      { text: " ", color: "plain" },
      { text: "Summit", color: "type" },
      { text: "(", color: "bracket" },
      { text: "{", color: "plain" },
    ],
  },
  {
    tokens: [
      { text: "    ...peak", color: "variable" },
      { text: ",", color: "plain" },
    ],
  },
  {
    tokens: [
      { text: "    elevation", color: "property" },
      { text: ",", color: "plain" },
    ],
  },
  {
    tokens: [
      { text: "    conquered", color: "property" },
      { text: ": ", color: "plain" },
      { text: "true", color: "keyword" },
    ],
  },
  {
    tokens: [
      { text: "  }", color: "plain" },
      { text: ")", color: "bracket" },
    ],
  },
  { tokens: [{ text: "}", color: "plain" }] },
] as const

export function MountainAnimation() {
  const [scrollY, setScrollY] = useState(0)
  const [isLoaded, setIsLoaded] = useState(false)
  const [visibleLines, setVisibleLines] = useState(0)
  const [currentCharIndex, setCurrentCharIndex] = useState(0)
  const editorRef = useRef<HTMLDivElement>(null)
  const [hasStartedTyping, setHasStartedTyping] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setIsLoaded(true)
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasStartedTyping) {
          setHasStartedTyping(true)
        }
      },
      { threshold: 0.3 },
    )

    if (editorRef.current) {
      observer.observe(editorRef.current)
    }

    return () => observer.disconnect()
  }, [hasStartedTyping])

  useEffect(() => {
    if (!hasStartedTyping) return

    const typeNextLine = () => {
      if (visibleLines < codeLines.length) {
        setVisibleLines((prev) => prev + 1)
      }
    }

    const timer = setTimeout(typeNextLine, 80)
    return () => clearTimeout(timer)
  }, [hasStartedTyping, visibleLines])

  const renderLine = (line: (typeof codeLines)[number], lineIndex: number) => {
    return line.tokens.map((token, tokenIndex) => (
      <span key={tokenIndex} className={syntaxColors[token.color as keyof typeof syntaxColors]}>
        {token.text}
      </span>
    ))
  }

  return (
    <div ref={containerRef}  className="relative min-h-[2vh] w-full bg-white">
      {/* Hero Section */}
      <section className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Background Mountain Image with Parallax */}
        <ImageComponent />

        <div
          className="pointer-events-none absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          }}
        />
        {/* Corner accents */}
        <div className="absolute left-8 top-8 h-16 w-px bg-gradient-to-b from-white/40 to-transparent" />
        <div className="absolute left-8 top-8 h-px w-16 bg-gradient-to-r from-white/40 to-transparent" />
        <div className="absolute right-8 top-8 h-16 w-px bg-gradient-to-b from-white/40 to-transparent" />
        <div className="absolute right-8 top-8 h-px w-16 bg-gradient-to-l from-white/40 to-transparent" />
      </section>

      <section ref={editorRef} className="relative z-20 min-h-screen bg-white px-4 py-24 sm:px-6 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Persian Text Section - Left Side */}
            <div className="space-y-8 pr-4 lg:pr-8">
              {/* Icon with cyan accent */}
              <div className="flex items-center justify-end gap-3">
                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-cyan-500/10 to-cyan-600/10 flex items-center justify-center shadow-[0_4px_20px_-4px_rgba(0,201,167,0.3)]">
                  <svg className="h-6 w-6 text-cyan-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <span className="text-sm font-semibold text-cyan-600">کد مدرن، خلاقیت نامحدود</span>
              </div>

              {/* Title with shadow */}
              <h2 className="text-4xl md:text-5xl font-bold text-black leading-tight text-right drop-shadow-[0_4px_8px_rgba(0,0,0,0.08)]">
                <span className="bg-gradient-to-r from-cyan-600 to-cyan-500 bg-clip-text text-transparent">
                  نوآوری
                </span> در اوج{" "}
                <span className="relative">
                  کدنویسی
                  <span className="absolute -bottom-2 right-0 h-1 w-24 bg-gradient-to-r from-cyan-500 to-transparent rounded-full"></span>
                </span>
              </h2>

              {/* Description with shadows and cyan highlights */}
              <div className="space-y-6 text-right">
                <p className="text-lg text-gray-800 leading-relaxed drop-shadow-[0_2px_4px_rgba(0,0,0,0.05)]">
                  هر خط کد، یک گام به سوی قله‌های <span className="font-bold text-cyan-600">خلاقیت دیجیتال</span> است. 
                  ما با تکنولوژی‌های مدرن، راه‌حل‌هایی می‌سازیم که مرزهای ممکن را جابه‌جا می‌کنند.
                </p>
                
                <div className="bg-gradient-to-l from-cyan-50/50 to-white p-6 rounded-2xl border border-cyan-100/50 shadow-[0_8px_32px_rgba(0,201,167,0.08)]">
                  <div className="flex items-center justify-end gap-3 mb-4">
                    <div className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse"></div>
                    <span className="font-semibold text-cyan-700">ویژگی‌های کلیدی</span>
                  </div>
                  <ul className="space-y-3 text-right pr-4">
                    {[
                      { icon: "⚡", text: "عملکرد فوق‌العاده سریع و بهینه", highlight: "سریع" },
                      { icon: "🔒", text: "امنیت در سطح سازمانی", highlight: "امنیت" },
                      { icon: "🎨", text: "تجربه کاربری منحصر به فرد", highlight: "تجربه کاربری" },
                      { icon: "🚀", text: "قابل توسعه و مقیاس‌پذیر", highlight: "مقیاس‌پذیر" }
                    ].map((item, index) => (
                      <li key={index} className="flex items-center justify-end gap-2 text-gray-700">
                        <span className="text-cyan-500">{item.icon}</span>
                        <span>
                          {item.text.split(item.highlight).map((part, i, arr) => (
                            <span key={i}>
                              {part}
                              {i < arr.length - 1 && (
                                <span className="font-bold text-cyan-600">{item.highlight}</span>
                              )}
                            </span>
                          ))}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <p className="text-gray-700 leading-relaxed drop-shadow-[0_2px_4px_rgba(0,0,0,0.05)]">
                  با ترکیب <span className="font-bold text-cyan-600">هنر طراحی</span> و <span className="font-bold text-cyan-600">علم برنامه‌نویسی</span>، 
                  محصولاتی خلق می‌کنیم که نه تنها نیازهای شما را برآورده می‌کنند، 
                  بلکه تجربه‌ای فراموش‌نشدنی خلق می‌کنند.
                </p>
              </div>

              {/* Stats with shadows */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
                {[
                  { value: "۹۹.۹٪", label: "آپ‌تایم سرویس", color: "from-cyan-500 to-cyan-400" },
                  { value: "۵۰K+", label: "خط کد تولیدی", color: "from-cyan-500 to-emerald-400" },
                  { value: "۲۴/۷", label: "پشتیبانی", color: "from-cyan-500 to-blue-400" },
                  { value: "۱۰۰+", label: "پروژه موفق", color: "from-cyan-500 to-violet-400" }
                ].map((stat, index) => (
                  <div 
                    key={index} 
                    className="bg-white p-4 rounded-xl border border-gray-100 shadow-[0_4px_12px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_24px_rgba(0,201,167,0.1)] transition-shadow duration-300"
                  >
                    <div className={`text-2xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent drop-shadow-[0_2px_4px_rgba(0,0,0,0.1)]`}>
                      {stat.value}
                    </div>
                    <div className="text-sm text-gray-600 mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Code Editor - Right Side */}
            <div className="lg:pl-8" dir="ltr" >
              <div className="overflow-hidden rounded-2xl bg-black/90 shadow-[0_20px_70px_-15px_rgba(0,0,0,0.9),0_0_0_1px_rgba(255,255,255,0.05)] backdrop-blur-sm">
                {/* Title bar - softer and more minimal */}
                <div className="flex items-center justify-between bg-gradient-to-r from-gray-900/80 to-black/80 px-5 py-3">
                  <div className="flex items-center gap-3">
                    {/* Minimal traffic lights */}
                    <div className="flex gap-1.5">
                      <div className="h-2.5 w-2.5 rounded-full bg-red-500/70 hover:bg-red-500 transition-colors" />
                      <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/70 hover:bg-yellow-500 transition-colors" />
                      <div className="h-2.5 w-2.5 rounded-full bg-green-500/70 hover:bg-green-500 transition-colors" />
                    </div>
                    
                    {/* Subtle file path */}
                    <div className="ml-2 text-xs text-gray-400">
                      <span className="text-gray-300">summit</span>
                      <span className="text-gray-500">.ts</span>
                    </div>
                  </div>
                  
                  {/* Subtle window controls */}
                  <div className="flex items-center gap-3">
                    <div className="h-1.5 w-16 rounded-full bg-gradient-to-r from-gray-800 to-gray-700" />
                    <div className="text-xs text-gray-400">TypeScript</div>
                  </div>
                </div>

                {/* Editor content area */}
                <div className="flex">
                  {/* Line numbers - softer style */}
                  <div className="select-none bg-black/50 px-4 py-5 text-right font-mono text-sm leading-6 text-gray-500">
                    {codeLines.map((_, i) => (
                      <div
                        key={i}
                        className={`transition-all duration-200 ${
                          i < visibleLines
                            ? "opacity-100 text-gray-400"
                            : "opacity-30 text-gray-600"
                        }`}
                      >
                        {i + 1}
                      </div>
                    ))}
                  </div>

                  {/* Code content - with subtle highlight effect */}
                  <div className="relative flex-1 overflow-x-auto py-5 pl-4 pr-8">
                    {/* Subtle typing highlight effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/5 to-transparent opacity-0 animate-pulse" />
                    
                    {/* Code lines */}
                    <div className="relative font-mono text-sm leading-6">
                      {codeLines.map((line, lineIndex) => (
                        <div
                          key={lineIndex}
                          className={`transition-all duration-500 ease-out ${
                            lineIndex < visibleLines
                              ? "translate-x-0 opacity-100"
                              : "translate-x-4 opacity-0"
                          }`}
                          style={{
                            transitionDelay: `${lineIndex * 50}ms`,
                          }}
                        >
                          {/* Line highlight effect */}
                          <div className={`absolute -left-4 h-6 w-[calc(100%+2rem)] rounded-md transition-all duration-300 ${
                            lineIndex === visibleLines - 1 && visibleLines < codeLines.length
                              ? "bg-cyan-500/10"
                              : "hover:bg-white/5"
                          }`} />
                          
                          {/* Code tokens */}
                          <span className="relative">
                            {lineIndex < visibleLines && renderLine(line, lineIndex)}
                          </span>
                          
                          {/* Cursor for current line */}
                          {lineIndex === visibleLines - 1 && visibleLines < codeLines.length && (
                            <span className="ml-1 inline-block h-4 w-[2px] animate-pulse bg-cyan-400" />
                          )}
                          
                          {/* Empty line placeholder */}
                          {line.tokens[0].text === "" && (
                            <span className="text-transparent">.</span>
                          )}
                        </div>
                      ))}
                      
                      {/* Blinking cursor at the end */}
                      {visibleLines >= codeLines.length && (
                        <div className="relative mt-1 flex items-center">
                          <div className="absolute -left-4 h-6 w-[calc(100%+2rem)] rounded-md bg-cyan-500/10" />
                          <span className="inline-block h-4 w-[2px] animate-pulse bg-cyan-400" />
                          <span className="ml-2 text-xs text-gray-400 animate-pulse">
                            // Ready to climb...
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Subtle status bar */}
                <div className="border-t border-gray-900/50 bg-gradient-to-r from-gray-900/40 to-black/40 px-5 py-2">
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-4 text-gray-400">
                      <span className="flex items-center gap-1.5">
                        <div className="h-1.5 w-1.5 rounded-full bg-green-400/70" />
                        <span>main</span>
                      </span>
                      <span className="hidden sm:inline">•</span>
                      <span className="hidden sm:inline">TypeScript 5.3</span>
                    </div>
                    <div className="flex items-center gap-4 text-gray-500">
                      <span>Ln {visibleLines}, Col 1</span>
                      <span className="hidden sm:inline">UTF-8</span>
                      <span className="hidden md:inline">•</span>
                      <span className="hidden md:inline">Prettier</span>
                    </div>
                  </div>
                  
                  {/* Progress indicator */}
                  <div className="mt-2 h-0.5 w-full overflow-hidden rounded-full bg-gray-900/50">
                    <div 
                      className="h-full rounded-full bg-gradient-to-r from-cyan-500/50 to-emerald-500/50 transition-all duration-300"
                      style={{ width: `${(visibleLines / codeLines.length) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="mt-8 flex items-center justify-center gap-4 text-sm text-gray-400">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gray-800 to-transparent" />
                <span className="flex items-center gap-2">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                  Mountain Summit Code
                </span>
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gray-800 to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes scrollLine {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(300%); }
        }
        
        @keyframes glow {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </div>
  )
}