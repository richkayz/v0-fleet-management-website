import type { Metadata } from "next"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { MobileBottomNav } from "@/components/layout/mobile-nav"
import { WhatsAppButton } from "@/components/layout/whatsapp-button"
import { ServicesHero } from "@/components/services/services-hero"
import { GPSTrackingSection } from "@/components/services/gps-tracking"
import { FuelMonitoringSection } from "@/components/services/fuel-monitoring"
import { DashCamerasSection } from "@/components/services/dash-cameras"
import { TelematicsSection } from "@/components/services/telematics"
import { AccessoriesSection } from "@/components/services/accessories"
import { CTASection } from "@/components/home/cta-section"

export const metadata: Metadata = {
  title: "Services",
  description: "Explore NAVITREK's comprehensive fleet management solutions including GPS tracking, fuel monitoring, AI dash cameras, fleet telematics, and vehicle accessories.",
}

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main className="pb-20 lg:pb-0">
        <ServicesHero />
        <GPSTrackingSection />
        <FuelMonitoringSection />
        <DashCamerasSection />
        <TelematicsSection />
        <AccessoriesSection />
        <CTASection />
      </main>
      <Footer />
      <MobileBottomNav />
      <WhatsAppButton />
    </>
  )
}
