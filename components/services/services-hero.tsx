"use client"

import { motion } from "framer-motion"
import { MapPin, Fuel, Camera, Gauge, Wrench } from "lucide-react"
import Link from "next/link"

const services = [
  { icon: MapPin, name: "GPS Tracking", href: "#gps-tracking" },
  { icon: Fuel, name: "Fuel Monitoring", href: "#fuel-monitoring" },
  { icon: Camera, name: "AI Dash Cameras", href: "#dash-cameras" },
  { icon: Gauge, name: "Fleet Telematics", href: "#telematics" },
  { icon: Wrench, name: "Vehicle Accessories", href: "#accessories" },
]

export function ServicesHero() {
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
            Our Solutions
          </span>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground tracking-tight leading-tight text-balance">
            Enterprise Fleet{" "}
            <span className="text-gradient">Management Solutions</span>
          </h1>
          
          <p className="mt-6 text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto text-pretty">
            Comprehensive telematics, tracking, and monitoring solutions designed to optimize your fleet operations and drive measurable results.
          </p>
        </motion.div>

        {/* Quick Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-3"
        >
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Link
                key={service.name}
                href={service.href}
                className="inline-flex items-center gap-2 px-4 py-2.5 glass rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors"
              >
                <Icon className="h-4 w-4 text-emerald" />
                {service.name}
              </Link>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
