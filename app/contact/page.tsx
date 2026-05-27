import type { Metadata } from "next"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { MobileBottomNav } from "@/components/layout/mobile-nav"
import { WhatsAppButton } from "@/components/layout/whatsapp-button"
import { ContactHero } from "@/components/contact/contact-hero"
import { ContactForm } from "@/components/contact/contact-form"
import { ContactInfo } from "@/components/contact/contact-info"
import { MapSection } from "@/components/contact/map-section"

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with NAVITREK Solutions Ltd. Request a demo, speak to an expert, or contact our support team for fleet management solutions.",
}

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="pb-20 lg:pb-0">
        <ContactHero />
        <section className="py-16 lg:py-24 bg-graphite">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
              <ContactForm />
              <ContactInfo />
            </div>
          </div>
        </section>
        <MapSection />
      </main>
      <Footer />
      <MobileBottomNav />
      <WhatsAppButton />
    </>
  )
}
