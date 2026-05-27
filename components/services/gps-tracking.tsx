"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { MapPin, Navigation, Map, Bell, Clock, Route, Shield, BarChart3, ArrowRight } from "lucide-react"

const features = [
  { icon: Navigation, title: "Real-Time Location", description: "Track vehicle positions with GPS accuracy updated every 10 seconds" },
  { icon: Map, title: "Route History", description: "Complete trip history with playback, stops, and route analysis" },
  { icon: Bell, title: "Geofencing Alerts", description: "Custom zone alerts for arrivals, departures, and boundary violations" },
  { icon: Clock, title: "Speed Monitoring", description: "Real-time speed tracking with configurable overspeeding alerts" },
  { icon: Route, title: "Route Optimization", description: "AI-powered route suggestions to reduce distance and fuel consumption" },
  { icon: Shield, title: "Anti-Theft Protection", description: "Instant alerts for unauthorized movement and remote immobilization" },
]

const stats = [
  { value: "10s", label: "Update Interval" },
  { value: "99.9%", label: "GPS Accuracy" },
  { value: "365", label: "Days History" },
]

export function GPSTrackingSection() {
  return (
    <section id="gps-tracking" className="py-20 lg:py-28 relative overflow-hidden scroll-mt-20">
      <div className="absolute inset-0 bg-graphite" />
      
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="w-14 h-14 rounded-xl bg-emerald/10 flex items-center justify-center mb-6">
              <MapPin className="h-7 w-7 text-emerald" />
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
              GPS Vehicle <span className="text-gradient">Tracking</span>
            </h2>
            
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              Real-time vehicle location monitoring with advanced route optimization, geofencing capabilities, and comprehensive trip analytics for complete fleet visibility.
            </p>

            {/* Stats */}
            <div className="mt-8 flex items-center gap-8">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-bold text-emerald">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-primary-foreground bg-gradient-to-r from-emerald to-emerald-glow rounded-xl hover:opacity-90 transition-opacity"
            >
              Get Started
              <ArrowRight className="h-4 w-4" />
            </Link>
            
            {/* GPS Device Image */}
            <div className="mt-8 relative rounded-xl overflow-hidden h-48">
              <Image
                src="/images/gps-tracker-device.jpg"
                alt="Professional GPS tracking device"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-graphite/60 to-transparent" />
            </div>
          </motion.div>

          {/* Features Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 gap-4"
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
                  <Icon className="h-5 w-5 text-emerald mb-3" />
                  <h3 className="font-semibold text-foreground text-sm mb-1">{feature.title}</h3>
                  <p className="text-xs text-muted-foreground">{feature.description}</p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
