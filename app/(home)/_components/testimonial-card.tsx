interface TestimonialCardProps {
  testimonial: {
    id: number
    quote: string
    subtitle: string
    name: string
    title: string
    company: string
    avatar: string
    logo: string
  }
  isMobile?: boolean
}

export default function TestimonialCard({ testimonial, isMobile = false }: TestimonialCardProps) {
  return (
    <div
      dir="rtl"
      className={`
        relative overflow-hidden flex-shrink-0
        border border-gray-200
        rounded-3xl
        bg-white text-gray-900
        shadow-lg
        transition-all duration-300 ease-in-out
        group cursor-pointer font-sans
        hover:border-teal-300 hover:shadow-xl
        hover:-translate-y-1
        ${isMobile ? 'scale-[0.95] hover:scale-[0.96]' : ''}
      `}
      style={{
        width: isMobile ? "320px" : "380px",
        height: isMobile ? "340px" : "400px",
        background: `
          radial-gradient(130% 90% at 20% 0%,
            rgba(20, 184, 166, 0.05) 0%,
            rgba(20, 184, 166, 0.02) 30%,
            transparent 60%),
          linear-gradient(180deg,
            rgba(255,255,255,0.98), rgba(249, 250, 251, 0.95))
        `,
        boxShadow: `
          inset 0 0 0 1px rgba(20, 184, 166, 0.1),
          0 8px 24px rgba(0, 0, 0, 0.08)
        `,
      }}
    >
      {/* Subtle Noise Texture (lighter for white background) */}
      <span
        className="pointer-events-none absolute inset-0 opacity-5 mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Hover Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-teal-400/0 via-teal-500/0 to-transparent group-hover:from-teal-400/3 group-hover:via-teal-500/2 group-hover:to-transparent transition-all duration-500" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-between p-6 md:p-8 text-right">
        <div>
          <blockquote className="text-gray-800 text-lg md:text-xl font-medium leading-relaxed md:leading-loose mb-3 md:mb-4">
            &ldquo;{testimonial.quote}&rdquo;
          </blockquote>
          <p className="text-gray-600 text-xs font-light">{testimonial.subtitle}</p>
        </div>

        <div className="flex items-center gap-3 mt-4 md:mt-6 flex-row-reverse justify-end">
          {/* Text Info */}
          <div className="text-left">
            <div className="text-gray-900 font-bold text-sm">{testimonial.name}</div>
            <div className="text-teal-600 text-xs mt-0.5">
              {testimonial.title} @ {testimonial.company}
            </div>
          </div>
          
          {/* Avatar & Logo */}
          <div className="relative flex items-center">
            <div className="relative z-10">
              <img
                src={testimonial.avatar || "/placeholder.svg"}
                alt={testimonial.name}
                className="w-10 h-10 md:w-12 md:h-12 rounded-full object-cover border-2 border-gray-200"
              />
            </div>
            <div className="absolute -right-2 md:-right-3 -bottom-1 z-20">
               <img
                src={testimonial.logo || "/placeholder.svg"}
                alt={`${testimonial.company} logo`}
                className="w-5 h-5 md:w-6 md:h-6 rounded-full bg-white border border-gray-300 p-0.5 md:p-1"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}