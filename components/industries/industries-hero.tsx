"use client"

import { motion } from "framer-motion"
import { Truck, HardHat, Droplet, Building2, Package } from "lucide-react"
import Link from "next/link"

const industries = [
  { icon: Truck, name: "Logistics", href: "#logistics" },
  { icon: HardHat, name: "Construction", href: "#construction" },
  { icon: Droplet, name: "Oil & Gas", href: "#oil-gas" },
  { icon: Building2, name: "Corporate", href: "#corporate" },
  { icon: Package, name: "Supply Chain", href: "#supply-chain" },
]

export function IndustriesHero() {
  return (
    <section className="relative pt-24 lg:pt-32 pb-16 lg:pb-20 overflow-hidden">
      <div className="absolute inset-0 bg-background">
        <motion.div
          className="absolute top-1/3 right-1/4 w-96 h-96 rounded-full bg-emerald/5 blur-3xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-4xl mx-auto"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium text-muted-foreground mb-6">
            Industries We Serve
          </span>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground tracking-tight leading-tight text-balance">
            Fleet Solutions for{" "}
            <span className="text-gradient">Every Industry</span>
          </h1>
          
          <p className="mt-6 text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto text-pretty">
            Tailored fleet management solutions designed to meet the unique challenges and requirements of your industry.
          </p>
        </motion.div>

        {/* Quick Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-3"
        >
          {industries.map((industry) => {
            const Icon = industry.icon
            return (
              <Link
                key={industry.name}
                href={industry.href}
                className="inline-flex items-center gap-2 px-4 py-2.5 glass rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors"
              >
                <Icon className="h-4 w-4 text-emerald" />
                {industry.name}
              </Link>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
