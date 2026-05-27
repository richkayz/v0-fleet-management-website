"use client"

import { motion } from "framer-motion"
import { Cpu, Satellite, Database, Shield, Zap, Globe } from "lucide-react"

const technologies = [
  {
    icon: Satellite,
    title: "GPS & GNSS Technology",
    description: "Multi-constellation satellite tracking with sub-meter accuracy for precise vehicle positioning worldwide.",
  },
  {
    icon: Cpu,
    title: "Omnicomm Fuel Sensors",
    description: "Industry-leading fuel level sensors with 99.5% accuracy, capable of detecting even minimal fuel discrepancies.",
  },
  {
    icon: Database,
    title: "Cloud Analytics Platform",
    description: "Enterprise-grade cloud infrastructure processing millions of data points daily for real-time fleet insights.",
  },
  {
    icon: Shield,
    title: "AI-Powered Dash Cameras",
    description: "Advanced computer vision for driver behavior analysis, collision detection, and predictive safety alerts.",
  },
  {
    icon: Zap,
    title: "Real-Time Telematics",
    description: "Instantaneous data transmission with millisecond latency for live fleet monitoring and immediate alerts.",
  },
  {
    icon: Globe,
    title: "Global Connectivity",
    description: "Multi-network SIM technology ensuring uninterrupted connectivity across borders and remote locations.",
  },
]

export function TechnologySection() {
  return (
    <section className="py-20 lg:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-background" />
      
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium text-muted-foreground mb-4">
            Technology Stack
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight">
            Powered by <span className="text-gradient">Advanced Technology</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            We leverage cutting-edge hardware and software to deliver unmatched fleet intelligence
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {technologies.map((tech, index) => {
            const Icon = tech.icon
            
            return (
              <motion.div
                key={tech.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-2xl p-6 lg:p-8 group hover:bg-secondary/30 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald/10 flex items-center justify-center mb-4 group-hover:bg-emerald/20 transition-colors">
                  <Icon className="h-6 w-6 text-emerald" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{tech.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{tech.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
