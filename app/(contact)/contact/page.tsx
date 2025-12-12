import { ContactHero } from "@/app/(contact)/_components/contact-hero"
import { ContactForm } from "@/app/(contact)/_components/contact-form"
import { ContactInfo } from "@/app/(contact)/_components/contact-info"
import { ContactFAQ } from "@/app/(contact)/_components/contact-faq"
import { ContactFooter } from "@/app/(contact)/_components/contact-footer"

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background">
      <ContactHero />
      <section className="py-16 md:py-24 px-4 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            <ContactForm />
            <ContactInfo />
          </div>
        </div>
      </section>
      <ContactFAQ />
    </main>
  )
}
