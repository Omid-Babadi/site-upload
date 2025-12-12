"use client"

import { motion } from "framer-motion"

const brands = [
  { name: "Google", logo: "/google-logo-simple.jpg" },
  { name: "Microsoft", logo: "/images/microsoft-logo.png" },
  { name: "Amazon", logo: "/gift-logos/amazon.png" },
  { name: "Meta", logo: "/meta-logo-simple.jpg" },
  { name: "Apple", logo: "/brands/apple.png" },
  { name: "Netflix", logo: "/netflix-logo-simple.jpg" },
  { name: "Spotify", logo: "/spotify-logo-simple.jpg" },
  { name: "Airbnb", logo: "/airbnb-logo-simple.jpg" },
]

const loopedBrands = [...brands, ...brands]

export function BrandCarousel() {
  return (
    <section className="py-24 px-6 bg-muted/30 overflow-hidden">
      <div className="max-w-4xl mx-auto text-center mb-16">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            دانشجویان ما در <span className="text-cyan-500">شرکت‌های برتر</span> کار می‌کنند
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            فارغ‌التحصیلان Dezera Academy امروز در بزرگ‌ترین و تاثیرگذارترین شرکت‌های فناوری جهان مشغول به کار هستند.
          </p>
        </motion.div>
      </div>

      <div className="relative">
        {/* Fade Edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-muted/30 to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-muted/30 to-transparent z-10" />

        {/* Top Row */}
        <motion.div
          className="flex gap-8 whitespace-nowrap mb-6"
          animate={{ x: [0, -1000] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 20,
              ease: "linear",
            },
          }}
        >
          {loopedBrands.map((brand, i) => (
            <div
              key={`top-${i}`}
              className="flex items-center justify-center w-40 h-20 bg-card border border-border rounded-2xl flex-shrink-0 shadow-sm hover:shadow-md transition-shadow"
            >
              <img
                src={brand.logo}
                alt={brand.name}
                loading="lazy"
                className="h-8 w-auto opacity-60 hover:opacity-100 transition-opacity"
              />
            </div>
          ))}
        </motion.div>

        {/* Bottom Row (reverse direction) */}
        <motion.div
          className="flex gap-8 whitespace-nowrap"
          animate={{ x: [-1000, 0] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 22,
              ease: "linear",
            },
          }}
        >
          {loopedBrands.map((brand, i) => (
            <div
              key={`bottom-${i}`}
              className="flex items-center justify-center w-40 h-20 bg-card border border-border rounded-2xl flex-shrink-0 shadow-sm hover:shadow-md transition-shadow"
            >
              <img
                src={brand.logo}
                alt={brand.name}
                loading="lazy"
                className="h-8 w-auto opacity-60 hover:opacity-100 transition-opacity"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
