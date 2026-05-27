"use client"

import { motion } from "framer-motion"

const partners = [
  { name: "Omnicomm", description: "Fuel Sensors" },
  { name: "Teltonika", description: "GPS Hardware" },
  { name: "Meitrack", description: "Tracking Devices" },
  { name: "Queclink", description: "IoT Solutions" },
  { name: "Concox", description: "Vehicle Tracking" },
  { name: "Ruptela", description: "Fleet Telematics" },
]

export function PartnersSection() {
  return (
    <section className="py-16 lg:py-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-background" />
      
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
            Technology Partners
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-wrap items-center justify-center gap-8 lg:gap-16"
        >
          {partners.map((partner, index) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group text-center"
            >
              <div className="px-6 py-4 rounded-xl glass hover:bg-secondary/30 transition-colors">
                <p className="text-lg font-semibold text-muted-foreground group-hover:text-foreground transition-colors">
                  {partner.name}
                </p>
                <p className="text-xs text-muted-foreground/70 mt-1">{partner.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
