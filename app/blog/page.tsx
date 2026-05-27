import type { Metadata } from "next"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { MobileBottomNav } from "@/components/layout/mobile-nav"
import { WhatsAppButton } from "@/components/layout/whatsapp-button"
import { BlogHero } from "@/components/blog/blog-hero"
import { BlogGrid } from "@/components/blog/blog-grid"
import { NewsletterSection } from "@/components/blog/newsletter-section"

export const metadata: Metadata = {
  title: "Blog & Insights",
  description: "Stay updated with the latest fleet management insights, telematics trends, fuel efficiency tips, and transport technology news from NAVITREK Solutions.",
}

export default function BlogPage() {
  return (
    <>
      <Header />
      <main className="pb-20 lg:pb-0">
        <BlogHero />
        <BlogGrid />
        <NewsletterSection />
      </main>
      <Footer />
      <MobileBottomNav />
      <WhatsAppButton />
    </>
  )
}
