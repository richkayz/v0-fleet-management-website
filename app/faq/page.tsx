import type { Metadata } from "next"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { MobileBottomNav } from "@/components/layout/mobile-nav"
import { WhatsAppButton } from "@/components/layout/whatsapp-button"
import { FAQHero } from "@/components/faq/faq-hero"
import { FAQAccordion } from "@/components/faq/faq-accordion"
import { FAQContact } from "@/components/faq/faq-contact"

export const metadata: Metadata = {
  title: "FAQ",
  description: "Find answers to frequently asked questions about NAVITREK fleet management solutions, GPS tracking, fuel monitoring, and telematics services.",
}

export default function FAQPage() {
  return (
    <>
      <Header />
      <main className="pb-20 lg:pb-0">
        <FAQHero />
        <FAQAccordion />
        <FAQContact />
      </main>
      <Footer />
      <MobileBottomNav />
      <WhatsAppButton />
    </>
  )
}
