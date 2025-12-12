import type { Metadata } from "next"
import { HeroSection } from "@/app/(about)/_components/hero-section"
import { StatsSection } from "@/app/(about)/_components/stats-section"
import { MissionSection } from "@/app/(about)/_components/mission-section"
import { TeamSection } from "@/app/(about)/_components/team-section"
import { ValuesSection } from "@/app/(about)/_components/values-section"
import { TimelineSection } from "@/app/(about)/_components/timeline-section"
import { CtaSection } from "@/app/(about)/_components/cta-section"

export const metadata: Metadata = {
  title: "About Us | Innovate - Building the Future Together",
  description:
    "Learn about our mission, values, and the passionate team behind Innovate. We're dedicated to creating innovative solutions that transform businesses worldwide.",
  keywords: ["about us", "company", "team", "mission", "values", "innovation"],
  openGraph: {
    title: "About Us | Innovate",
    description: "Discover our story, meet our team, and learn about our commitment to innovation and excellence.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | Innovate",
    description: "Discover our story, meet our team, and learn about our commitment to innovation.",
  },
}

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <HeroSection />
      <StatsSection />
      <MissionSection />
      <ValuesSection />
      <TeamSection />
      <TimelineSection />
      <CtaSection />
    </main>
  )
}
