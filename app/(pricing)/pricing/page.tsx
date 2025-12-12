import { PricingCards } from "@/app/(pricing)/_components/pricing-cards"
import { PricingFAQ } from "@/app/(pricing)/_components/pricing-faq"
import { PricingCTA } from "@/app/(pricing)/_components/pricing-cta"
import { TrustedBy } from "@/app/(pricing)/_components/trusted-by"

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-background mt-10">
      <TrustedBy />
      <PricingCards />
      <PricingFAQ />
      <PricingCTA />
    </main>
  )
}
