import { HeroSection } from "@/app/(home)/_components/hero-section"
import { CoursesSection } from "@/app/(home)/_components/courses-section"
import { BentoSection } from "@/app/(home)/_components/bento-section"
import { VideoSection } from "@/app/(home)/_components/video-section"
import { BrandCarousel } from "@/app/(home)/_components/brand-carousel"
import { FAQSection } from "@/app/(home)/_components/faq-section"
import { CTASection } from "@/app/(home)/_components/cta-section"
import { TestimonialCarousel } from '@/app/(home)/_components/testimonial-carousel'

import {MountainAnimation} from "@/app/(home)/_components/workflow"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      
      <main className="relative z-10">
        <HeroSection />
        <CoursesSection />
        <BentoSection />
        <VideoSection />
        <MountainAnimation />
        {/* <BrandCarousel /> */}
        <TestimonialCarousel />
        <FAQSection />
        <CTASection />
      </main>
    </div>
  )
}