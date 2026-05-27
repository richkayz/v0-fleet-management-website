import type { Metadata } from "next"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { MobileBottomNav } from "@/components/layout/mobile-nav"
import { WhatsAppButton } from "@/components/layout/whatsapp-button"
import { IndustriesHero } from "@/components/industries/industries-hero"
import { IndustrySection } from "@/components/industries/industry-section"
import { CTASection } from "@/components/home/cta-section"

export const metadata: Metadata = {
  title: "Industries",
  description: "NAVITREK serves logistics, construction, oil & gas, corporate fleets, and supply chain industries with tailored fleet management solutions.",
}

const industries = [
  {
    id: "logistics",
    title: "Logistics & Transportation",
    description: "Optimize your logistics fleet with real-time tracking, route optimization, and comprehensive delivery management. Reduce costs, improve delivery times, and enhance customer satisfaction.",
    features: [
      "Real-time shipment tracking",
      "Route optimization & planning",
      "Proof of delivery systems",
      "Driver behavior monitoring",
      "Fuel consumption analytics",
      "Maintenance scheduling",
    ],
    stats: [
      { value: "30%", label: "Delivery Efficiency" },
      { value: "25%", label: "Fuel Savings" },
      { value: "40%", label: "Route Optimization" },
    ],
    color: "emerald" as const,
  },
  {
    id: "construction",
    title: "Construction",
    description: "Manage heavy equipment and construction vehicles across multiple sites. Track asset utilization, prevent theft, and ensure regulatory compliance with our specialized construction fleet solutions.",
    features: [
      "Heavy equipment tracking",
      "Site geofencing alerts",
      "Equipment utilization reports",
      "Theft prevention systems",
      "Maintenance monitoring",
      "Operator authentication",
    ],
    stats: [
      { value: "35%", label: "Asset Utilization" },
      { value: "50%", label: "Theft Reduction" },
      { value: "20%", label: "Downtime Reduction" },
    ],
    color: "gold" as const,
  },
  {
    id: "oil-gas",
    title: "Oil & Gas",
    description: "Secure and efficient fleet management for fuel tankers, service vehicles, and offshore logistics. Meet strict safety standards while maximizing operational efficiency in demanding environments.",
    features: [
      "Hazmat compliance tracking",
      "Fuel cargo monitoring",
      "Remote area connectivity",
      "Safety incident reporting",
      "Driver certification tracking",
      "Emergency response systems",
    ],
    stats: [
      { value: "99%", label: "Compliance Rate" },
      { value: "40%", label: "Safety Improvement" },
      { value: "15%", label: "Operational Savings" },
    ],
    color: "emerald" as const,
  },
  {
    id: "corporate",
    title: "Corporate Fleets",
    description: "Comprehensive fleet management for company vehicles, executive transport, and employee mobility programs. Optimize vehicle allocation and reduce total cost of ownership.",
    features: [
      "Vehicle allocation management",
      "Driver assignment systems",
      "Expense tracking & reporting",
      "Policy compliance monitoring",
      "Carbon footprint tracking",
      "Insurance integration",
    ],
    stats: [
      { value: "25%", label: "Cost Reduction" },
      { value: "30%", label: "Utilization Increase" },
      { value: "100%", label: "Policy Compliance" },
    ],
    color: "gold" as const,
  },
  {
    id: "supply-chain",
    title: "Supply Chain & Distribution",
    description: "End-to-end visibility across your supply chain with integrated fleet tracking, warehouse connectivity, and delivery optimization for seamless distribution operations.",
    features: [
      "End-to-end visibility",
      "Warehouse integration",
      "Last-mile optimization",
      "Temperature monitoring",
      "ETA predictions",
      "Customer notifications",
    ],
    stats: [
      { value: "50%", label: "Visibility Improvement" },
      { value: "35%", label: "On-time Delivery" },
      { value: "20%", label: "Cost Efficiency" },
    ],
    color: "emerald" as const,
  },
]

export default function IndustriesPage() {
  return (
    <>
      <Header />
      <main className="pb-20 lg:pb-0">
        <IndustriesHero />
        {industries.map((industry, index) => (
          <IndustrySection
            key={industry.id}
            {...industry}
            reversed={index % 2 === 1}
          />
        ))}
        <CTASection />
      </main>
      <Footer />
      <MobileBottomNav />
      <WhatsAppButton />
    </>
  )
}
