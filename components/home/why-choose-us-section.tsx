"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Target, Eye, TrendingDown, Expand, Shield, Headphones } from "lucide-react"

const features = [
  {
    icon: Target,
    title: "Enterprise-Level Precision",
    description: "Military-grade GPS tracking with Omnicomm fuel sensors delivering 99.5% accuracy for mission-critical fleet operations.",
  },
  {
    icon: Eye,
    title: "Real-Time Monitoring",
    description: "24/7 live fleet visibility with instant alerts, comprehensive dashboards, and actionable insights delivered in real-time.",
  },
  {
    icon: TrendingDown,
    title: "Operational Cost Reduction",
    description: "Reduce fuel costs by up to 25%, minimize maintenance expenses, and optimize route efficiency with data-driven decisions.",
  },
  {
    icon: Expand,
    title: "Scalable Solutions",
    description: "From 10 vehicles to 10,000+ fleets, our platform scales seamlessly with your business growth and operational demands.",
  },
  {
    icon: Shield,
    title: "Advanced Security",
    description: "Multi-layer security with vehicle immobilization, theft prevention, driver authentication, and comprehensive audit trails.",
  },
  {
    icon: Headphones,
    title: "Dedicated Support",
    description: "Expert technical support team available 24/7 with rapid response times and personalized fleet management consultation.",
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

export function WhyChooseUsSection() {
  return (
    <section className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-background" />
      
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-emerald/5 to-transparent" />
      
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium text-muted-foreground mb-4">
              Why NAVITREK
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight leading-tight">
              The Enterprise Choice for{" "}
              <span className="text-gradient">Fleet Intelligence</span>
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              NAVITREK Solutions Ltd combines cutting-edge technology with industry expertise to deliver fleet management solutions that drive measurable results for transport operations of any scale.
            </p>
            
            {/* Image */}
            <div className="mt-8 relative rounded-2xl overflow-hidden h-64">
              <Image
                src="/images/control-room.jpg"
                alt="Fleet management control room with monitoring screens"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-graphite/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <div className="glass rounded-xl p-4">
                  <p className="text-sm font-medium text-foreground">24/7 Fleet Monitoring Center</p>
                  <p className="text-xs text-muted-foreground">Real-time oversight of your entire fleet</p>
                </div>
              </div>
            </div>
            
            {/* Key Metrics */}
            <div className="mt-10 grid grid-cols-3 gap-6">
              <div className="text-center lg:text-left">
                <p className="text-3xl lg:text-4xl font-bold text-emerald">25%</p>
                <p className="text-sm text-muted-foreground mt-1">Fuel Savings</p>
              </div>
              <div className="text-center lg:text-left">
                <p className="text-3xl lg:text-4xl font-bold text-gold">40%</p>
                <p className="text-sm text-muted-foreground mt-1">Efficiency Gain</p>
              </div>
              <div className="text-center lg:text-left">
                <p className="text-3xl lg:text-4xl font-bold text-emerald">99%</p>
                <p className="text-sm text-muted-foreground mt-1">Uptime SLA</p>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Features Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 gap-4 lg:gap-6"
          >
            {features.map((feature) => {
              const Icon = feature.icon
              
              return (
                <motion.div
                  key={feature.title}
                  variants={itemVariants}
                  className="glass rounded-xl p-5 lg:p-6 hover:bg-secondary/30 transition-colors group"
                >
                  <div className="w-11 h-11 rounded-lg bg-emerald/10 flex items-center justify-center mb-4 group-hover:bg-emerald/20 transition-colors">
                    <Icon className="h-5 w-5 text-emerald" />
                  </div>
                  <h3 className="text-base font-semibold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
