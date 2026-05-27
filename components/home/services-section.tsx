"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { MapPin, Fuel, Camera, Gauge, Wrench, ArrowRight } from "lucide-react"

const services = [
  {
    icon: MapPin,
    title: "GPS Tracking",
    description: "Real-time vehicle location monitoring with advanced route optimization and geofencing capabilities.",
    features: ["Live Location", "Route History", "Geofencing", "Speed Alerts"],
    href: "/services#gps-tracking",
    color: "emerald",
    image: "/images/gps-tracker-device.jpg",
  },
  {
    icon: Fuel,
    title: "Fuel Monitoring",
    description: "High-precision Omnicomm sensors with 99.5% accuracy for complete fuel accountability and theft prevention.",
    features: ["99.5% Accuracy", "Theft Detection", "Consumption Analytics", "Cost Reports"],
    href: "/services#fuel-monitoring",
    color: "gold",
    image: "/images/fuel-monitoring.jpg",
  },
  {
    icon: Camera,
    title: "AI Dash Cameras",
    description: "Intelligent video telematics with driver behavior analysis, collision detection, and real-time alerts.",
    features: ["HD Recording", "AI Analysis", "Driver Scoring", "Cloud Storage"],
    href: "/services#dash-cameras",
    color: "emerald",
    image: "/images/dash-camera.jpg",
  },
  {
    icon: Gauge,
    title: "Fleet Telematics",
    description: "Comprehensive fleet analytics platform with predictive maintenance and performance optimization.",
    features: ["Live Dashboard", "Maintenance Alerts", "Performance KPIs", "Custom Reports"],
    href: "/services#telematics",
    color: "gold",
    image: "/images/dashboard-preview.jpg",
  },
  {
    icon: Wrench,
    title: "Vehicle Accessories",
    description: "Premium fleet accessories including immobilizers, sensors, and communication equipment.",
    features: ["Immobilizers", "Sensors", "Communication", "Installation"],
    href: "/services#accessories",
    color: "emerald",
    image: "/images/service-technician.jpg",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
}

export function ServicesSection() {
  return (
    <section className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-graphite" />
      
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium text-muted-foreground mb-4">
            Our Solutions
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight text-balance">
            Enterprise Fleet Management{" "}
            <span className="text-gradient">Solutions</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Comprehensive telematics and fleet intelligence solutions designed for operational excellence
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, index) => {
            const Icon = service.icon
            const isGold = service.color === "gold"
            
            return (
              <motion.div
                key={service.title}
                variants={itemVariants}
                className={`group relative glass rounded-2xl overflow-hidden hover:bg-secondary/30 transition-colors ${
                  index === 4 ? "lg:col-start-2" : ""
                }`}
              >
                {/* Image */}
                <div className="relative h-40 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-graphite to-transparent" />
                  {/* Icon Badge */}
                  <div className={`absolute bottom-4 left-4 w-12 h-12 rounded-xl flex items-center justify-center ${
                    isGold ? "bg-gold/20" : "bg-emerald/20"
                  } backdrop-blur-sm`}>
                    <Icon className={`h-6 w-6 ${isGold ? "text-gold" : "text-emerald"}`} />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {service.features.map((feature) => (
                      <span
                        key={feature}
                        className="px-3 py-1 text-xs font-medium text-muted-foreground bg-secondary/50 rounded-full"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* Link */}
                  <Link
                    href={service.href}
                    className={`inline-flex items-center gap-2 text-sm font-medium transition-colors ${
                      isGold ? "text-gold hover:text-gold/80" : "text-emerald hover:text-emerald/80"
                    }`}
                  >
                    Learn More
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-8 py-4 text-base font-semibold text-primary-foreground bg-gradient-to-r from-emerald to-emerald-glow rounded-xl hover:opacity-90 transition-opacity"
          >
            View All Solutions
            <ArrowRight className="h-5 w-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
