"use client"

import { motion } from "framer-motion"
import { Target, Eye, Compass } from "lucide-react"

export function MissionVision() {
  return (
    <section className="py-20 lg:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-graphite" />
      
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass rounded-2xl p-8 lg:p-10"
          >
            <div className="w-14 h-14 rounded-xl bg-emerald/10 flex items-center justify-center mb-6">
              <Target className="h-7 w-7 text-emerald" />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-4">Our Mission</h3>
            <p className="text-muted-foreground leading-relaxed">
              To empower transport businesses with cutting-edge fleet intelligence solutions that drive operational efficiency, reduce costs, and enhance safety across every mile traveled.
            </p>
          </motion.div>

          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="glass rounded-2xl p-8 lg:p-10"
          >
            <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center mb-6">
              <Eye className="h-7 w-7 text-gold" />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-4">Our Vision</h3>
            <p className="text-muted-foreground leading-relaxed">
              To become the most trusted fleet management partner in Africa, setting the global standard for transport intelligence and operational excellence in the logistics industry.
            </p>
          </motion.div>

          {/* Values */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass rounded-2xl p-8 lg:p-10"
          >
            <div className="w-14 h-14 rounded-xl bg-emerald/10 flex items-center justify-center mb-6">
              <Compass className="h-7 w-7 text-emerald" />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-4">Our Values</h3>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald" />
                Precision & Accuracy
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald" />
                Innovation & Excellence
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald" />
                Client Partnership
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald" />
                Integrity & Trust
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
