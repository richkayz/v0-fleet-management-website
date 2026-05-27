"use client"

import Image from "next/image"
import { motion } from "framer-motion"

export function AboutHero() {
  return (
    <section className="relative pt-24 lg:pt-32 pb-16 lg:pb-24 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/team-meeting.jpg"
          alt="NAVITREK team meeting"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-graphite via-graphite/95 to-graphite/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-graphite via-transparent to-graphite/50" />
      </div>
      
      {/* Grid Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}
      />
      
      <motion.div
        className="absolute top-1/3 right-1/4 w-96 h-96 rounded-full bg-emerald/10 blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-4xl mx-auto"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium text-muted-foreground mb-6">
            About NAVITREK
          </span>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground tracking-tight leading-tight text-balance">
            Pioneering{" "}
            <span className="text-gradient">Fleet Intelligence</span>{" "}
            for the Modern Era
          </h1>
          
          <p className="mt-6 text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto text-pretty">
            NAVITREK Solutions Ltd is a technology-driven fleet management company specializing in intelligent transport monitoring solutions. We empower businesses with precision tracking, fuel intelligence, and AI-powered telematics.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {[
            { value: "2018", label: "Founded" },
            { value: "500+", label: "Enterprise Clients" },
            { value: "15,000+", label: "Vehicles Managed" },
            { value: "24/7", label: "Support Available" },
          ].map((stat) => (
            <div key={stat.label} className="glass rounded-2xl p-6 text-center">
              <p className="text-2xl lg:text-3xl font-bold text-gradient">{stat.value}</p>
              <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
            </div>
          ))}
        </motion.div>
        
        {/* Image Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 grid grid-cols-3 gap-4"
        >
          <div className="relative h-32 lg:h-48 rounded-xl overflow-hidden">
            <Image
              src="/images/control-room.jpg"
              alt="Fleet control room"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-graphite/60 to-transparent" />
          </div>
          <div className="relative h-32 lg:h-48 rounded-xl overflow-hidden">
            <Image
              src="/images/truck-driver.jpg"
              alt="Professional driver"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-graphite/60 to-transparent" />
          </div>
          <div className="relative h-32 lg:h-48 rounded-xl overflow-hidden">
            <Image
              src="/images/service-technician.jpg"
              alt="Service technician"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-graphite/60 to-transparent" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
