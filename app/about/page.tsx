import type { Metadata } from "next"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { MobileBottomNav } from "@/components/layout/mobile-nav"
import { WhatsAppButton } from "@/components/layout/whatsapp-button"
import { AboutHero } from "@/components/about/about-hero"
import { MissionVision } from "@/components/about/mission-vision"
import { TechnologySection } from "@/components/about/technology-section"
import { LeadershipSection } from "@/components/about/leadership-section"
import { TimelineSection } from "@/components/about/timeline-section"
import { CTASection } from "@/components/home/cta-section"

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about NAVITREK Solutions Ltd - A technology-driven fleet management company specializing in intelligent transport monitoring solutions for modern businesses.",
}

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="pb-20 lg:pb-0">
        <AboutHero />
        <MissionVision />
        <TechnologySection />
        <LeadershipSection />
        <TimelineSection />
        <CTASection />
      </main>
      <Footer />
      <MobileBottomNav />
      <WhatsAppButton />
    </>
  )
}
