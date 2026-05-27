"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Gauge, LayoutDashboard, Wrench, BarChart3, Bell, Users, ArrowRight } from "lucide-react"

const features = [
  { icon: LayoutDashboard, title: "Live Dashboard", description: "Real-time fleet overview with customizable widgets and KPIs" },
  { icon: Wrench, title: "Predictive Maintenance", description: "AI-driven maintenance alerts based on vehicle diagnostics" },
  { icon: BarChart3, title: "Performance Analytics", description: "Comprehensive reports on fleet efficiency and utilization" },
  { icon: Bell, title: "Smart Alerts", description: "Configurable notifications for any fleet event or threshold" },
  { icon: Users, title: "Driver Management", description: "Complete driver profiles with performance tracking and coaching" },
  { icon: Gauge, title: "OBD-II Integration", description: "Direct vehicle diagnostics including engine data and DTCs" },
]

const stats = [
  { value: "40%", label: "Efficiency Gain" },
  { value: "Real-Time", label: "Data Updates" },
  { value: "99.9%", label: "Platform Uptime" },
]

export function TelematicsSection() {
  return (
    <section id="telematics" className="py-20 lg:py-28 relative overflow-hidden scroll-mt-20">
      <div className="absolute inset-0 bg-background" />
      
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Features Grid - Left */}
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

          {/* Content - Right */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2"
          >
            <div className="w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center mb-6">
              <Gauge className="h-7 w-7 text-gold" />
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
              Fleet <span className="text-gradient">Telematics Platform</span>
            </h2>
            
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              Comprehensive fleet analytics platform with predictive maintenance, performance optimization, and enterprise reporting. Make data-driven decisions with real-time fleet intelligence.
            </p>

            {/* Stats */}
            <div className="mt-8 flex items-center gap-8">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-bold text-gold">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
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
          </motion.div>
        </div>
      </div>
    </section>
  )
}
