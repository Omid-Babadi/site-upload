"use client"
import { useRef, useState, useEffect } from "react"
import { motion, useInView } from "framer-motion"
import TestimonialCard from "./testimonial-card"

export const testimonials = [
  {
    id: 1,
    quote:
      "نقشه‌راه‌های Dezera دقیقاً همان چیزی بود که همیشه دنبالش بودم؛ مسیری روشن، استاندارد و بدون سردرگمی. حالا بعد از سه ماه اولین پروژه‌های واقعی‌ام را تحویل می‌دهم.",
    subtitle: "یادگیری منظم، بدون اتلاف زمان و با برنامه‌ریزی کاملاً شخصی‌سازی‌شده.",
    name: "پارسا اکبری",
    title: "Front-end Developer",
    company: "Freelancer",
    avatar: "/avatars/parsa.jpg",
    logo: "/logos/freelancer.svg",
  },
  {
    id: 2,
    quote:
      "دستیار هوش مصنوعی Dezera برای من حکم یک منتور واقعی را دارد. هرجا گیر می‌کنم نه‌تنها جواب می‌دهد بلکه توضیح می‌دهد چرا راه‌حل درست همین است.",
    subtitle: "پشتیبانی ۲۴/۷ و توضیحات دقیق؛ چیزی که همیشه کم بود.",
    name: "سارا میرزایی",
    title: "Backend Engineer",
    company: "Shatel",
    avatar: "/avatars/sara.jpg",
    logo: "/logos/shatel.svg",
  },
  {
    id: 3,
    quote:
      "ترکیب تمرین‌های روزانه، پروژه‌های واقعی و استراتژی بازی‌وارسازی باعث شد بالاخره بتوانم یادگیری را به یک عادت تبدیل کنم.",
    subtitle: "Dezera نه‌فقط آموزش، بلکه تغییر سبک یادگیری من بود.",
    name: "محمد خیاطی",
    title: "Mobile Developer",
    company: "Snapp",
    avatar: "/avatars/mohammad.jpg",
    logo: "/logos/snapp.svg",
  },
  {
    id: 4,
    quote:
      "دوره‌های خودکار Dezera فوق‌العاده‌اند. محتوا دقیقاً متناسب با سطح من ساخته شد و هر درس شامل تمرین، پروژه و کوئیز بود. تجربه‌ای که حتی دوره‌های گران‌قیمت ندارند!",
    subtitle: "کاملاً قابل شخصی‌سازی، دقیق و حرفه‌ای.",
    name: "نرگس نادری",
    title: "Full-stack Developer",
    company: "Aparat",
    avatar: "/avatars/narges.jpg",
    logo: "/logos/aparat.svg",
  },
]

export function TestimonialCarousel() {
  const containerRef = useRef<HTMLElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const [isMobile, setIsMobile] = useState(false)
  
  // Triggers when 20% of the component is visible in viewport
  const isInView = useInView(containerRef, { amount: 0.2, margin: "0px 0px -100px 0px" })

  const duplicatedTestimonials = [...testimonials, ...testimonials, ...testimonials]

  // Check for mobile view
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  return (
    <>
      {/* Global Background Override 
        This div is fixed to the screen but only visible when this component is in view.
      */}
      <motion.div 
        className="fixed inset-0 z-0 bg-white pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: isInView ? 1 : 0 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
      />

      <section ref={containerRef} className="relative py-16 md:py-32 overflow-hidden z-10">
        
        {/* Header Text */}
        <div className="relative max-w-4xl mx-auto text-center mb-12 md:mb-20 px-4 md:px-6 z-20">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl md:text-4xl lg:text-6xl font-black text-gray-900 mb-4 md:mb-6 tracking-tight" dir="rtl">
              دانشجویان ما <span className="text-cyan-600">چه می‌گویند؟</span>
            </h2>
            <p className="text-cyan-600 text-base md:text-lg lg:text-xl max-w-2xl mx-auto leading-relaxed px-4" dir="rtl">
              به هزاران توسعه‌دهنده‌ای بپیوندید که مسیر شغلی خود را با آکادمی Dezera متحول کرده‌اند.
            </p>
          </motion.div>
        </div>

        {/* Carousel Container */}
        <div className="relative w-full h-[280px] md:h-[360px] overflow-hidden z-20 px-4 md:px-0">
          
          {/* Gradient Fade Sides (Responsive) */}
          <div className="absolute left-0 top-0 w-8 md:w-16 lg:w-32 h-full bg-gradient-to-r from-white to-transparent z-30 pointer-events-none" />
          <div className="absolute right-0 top-0 w-8 md:w-16 lg:w-32 h-full bg-gradient-to-l from-white to-transparent z-30 pointer-events-none" />

          {/* Scrolling Track */}
          <div
            ref={scrollRef}
            className="flex gap-4 md:gap-6 animate-scroll"
            style={{
              width: "fit-content",
            }}
          >
            {duplicatedTestimonials.map((testimonial, index) => (
              <div key={`${testimonial.id}-${index}`} style={{ flexShrink: 0 }}>
                <TestimonialCard testimonial={testimonial} isMobile={isMobile} />
              </div>
            ))}
          </div>

          <style jsx>{`
            @keyframes scroll {
              0% {
                transform: translateX(0);
              }
              100% {
                /* Responsive calculation */
                transform: translateX(calc(-${isMobile ? '320px' : '380px'} * 4 - ${isMobile ? '16px' : '24px'} * 4));
              }
            }
            @keyframes scroll-mobile-slow {
              0% {
                transform: translateX(0);
              }
              100% {
                transform: translateX(calc(-320px * 4 - 16px * 4));
              }
            }
            .animate-scroll {
              animation: ${isMobile ? 'scroll-mobile-slow 60s linear infinite' : 'scroll 40s linear infinite'};
            }
            .animate-scroll:hover {
              animation-play-state: paused;
            }
            
            /* For mobile touch scrolling */
            @media (max-width: 640px) {
              .animate-scroll {
                animation: scroll-mobile-slow 60s linear infinite;
              }
            }
          `}</style>
        </div>

        {/* Mobile indicator dots */}
        <div className="flex justify-center mt-8 md:hidden z-20">
          <div className="flex gap-2">
            {[0, 1, 2, 3].map((dot) => (
              <div key={dot} className="w-2 h-2 rounded-full bg-gray-300"></div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}