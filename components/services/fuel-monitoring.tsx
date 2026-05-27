"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { Fuel, Droplets, AlertTriangle, TrendingDown, FileText, Gauge, ArrowRight } from "lucide-react"

const features = [
  { icon: Droplets, title: "99.5% Accuracy", description: "Omnicomm sensors with industry-leading precision for exact fuel levels" },
  { icon: AlertTriangle, title: "Theft Detection", description: "Instant alerts for unauthorized fuel drainage or suspicious activity" },
  { icon: TrendingDown, title: "Consumption Analytics", description: "Detailed fuel consumption reports by vehicle, driver, and route" },
  { icon: FileText, title: "Automated Reports", description: "Scheduled fuel reports delivered to your inbox daily or weekly" },
  { icon: Gauge, title: "Fill-up Tracking", description: "Automatic detection and verification of all refueling events" },
  { icon: Fuel, title: "Cost Analysis", description: "Real-time fuel cost tracking with budget monitoring and alerts" },
]

const benefits = [
  { value: "25%", label: "Average Fuel Savings" },
  { value: "99.5%", label: "Measurement Accuracy" },
  { value: "100%", label: "Theft Detection Rate" },
]

export function FuelMonitoringSection() {
  return (
    <section id="fuel-monitoring" className="py-20 lg:py-28 relative overflow-hidden scroll-mt-20">
      <div className="absolute inset-0 bg-background" />
      
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Features Grid - Left on desktop */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 gap-4 order-2 lg:order-1"
          >
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="glass rounded-xl p-5 hover:bg-secondary/30 transition-colors"
                >
                  <Icon className="h-5 w-5 text-gold mb-3" />
                  <h3 className="font-semibold text-foreground text-sm mb-1">{feature.title}</h3>
                  <p className="text-xs text-muted-foreground">{feature.description}</p>
                </motion.div>
              )
            })}
          </motion.div>

          {/* Content - Right on desktop */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2"
          >
            <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center mb-6">
              <Fuel className="h-7 w-7 text-gold" />
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
              Precision <span className="text-gradient">Fuel Monitoring</span>
            </h2>
            
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              Powered by Omnicomm high-precision fuel level sensors with 99.5% accuracy. Eliminate fuel theft, optimize consumption, and gain complete accountability over your fleet&apos;s fuel costs.
            </p>

            {/* Benefits */}
            <div className="mt-8 flex items-center gap-8">
              {benefits.map((benefit) => (
                <div key={benefit.label}>
                  <p className="text-2xl font-bold text-gold">{benefit.value}</p>
                  <p className="text-sm text-muted-foreground">{benefit.label}</p>
                </div>
              ))}
            </div>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-accent-foreground bg-gradient-to-r from-gold to-gold-muted rounded-xl hover:opacity-90 transition-opacity"
            >
              Get Started
              <ArrowRight className="h-4 w-4" />
            </Link>
            
            {/* Fuel Monitoring Image */}
            <div className="mt-8 relative rounded-xl overflow-hidden h-48">
              <Image
                src="/images/fuel-monitoring.jpg"
                alt="Fuel monitoring sensor installation"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
