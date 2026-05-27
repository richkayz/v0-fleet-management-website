"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Wrench, Lock, Radio, Thermometer, Battery, Settings, ArrowRight } from "lucide-react"

const accessories = [
  {
    icon: Lock,
    title: "Vehicle Immobilizers",
    description: "Remote engine immobilization with secure authentication for theft prevention and fleet control.",
  },
  {
    icon: Thermometer,
    title: "Temperature Sensors",
    description: "Real-time temperature monitoring for cold chain logistics and perishable goods transport.",
  },
  {
    icon: Radio,
    title: "Communication Systems",
    description: "Two-way communication devices for instant driver-dispatch coordination.",
  },
  {
    icon: Battery,
    title: "Power Management",
    description: "Battery monitoring and backup power solutions for uninterrupted tracking.",
  },
  {
    icon: Settings,
    title: "CAN Bus Readers",
    description: "Direct vehicle computer integration for comprehensive diagnostics and data.",
  },
  {
    icon: Wrench,
    title: "Professional Installation",
    description: "Expert installation services with warranty coverage and ongoing support.",
  },
]

export function AccessoriesSection() {
  return (
    <section id="accessories" className="py-20 lg:py-28 relative overflow-hidden scroll-mt-20">
      <div className="absolute inset-0 bg-graphite" />
      
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="w-14 h-14 mx-auto rounded-xl bg-emerald/10 flex items-center justify-center mb-6">
            <Wrench className="h-7 w-7 text-emerald" />
          </div>
          
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
            Vehicle <span className="text-gradient">Accessories</span>
          </h2>
          
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Premium fleet accessories including immobilizers, sensors, and communication equipment for comprehensive vehicle control.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {accessories.map((accessory, index) => {
            const Icon = accessory.icon
            return (
              <motion.div
                key={accessory.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-2xl p-6 lg:p-8 hover:bg-secondary/30 transition-colors group"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald/10 flex items-center justify-center mb-4 group-hover:bg-emerald/20 transition-colors">
                  <Icon className="h-6 w-6 text-emerald" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{accessory.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{accessory.description}</p>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 text-base font-semibold text-primary-foreground bg-gradient-to-r from-emerald to-emerald-glow rounded-xl hover:opacity-90 transition-opacity"
          >
            Request Quote
            <ArrowRight className="h-5 w-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
