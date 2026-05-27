"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowRight, Phone } from "lucide-react"

export function CTASection() {
  return (
    <section className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/logistics-warehouse.jpg"
          alt="Logistics warehouse with fleet vehicles"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-graphite via-graphite/95 to-graphite/80" />
      </div>
      
      {/* Decorative Elements */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-emerald/10 blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-48 h-48 rounded-full bg-gold/10 blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 10, repeat: Infinity }}
      />
      
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald/10 text-sm font-medium text-emerald mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald animate-pulse" />
              Get Started Today
            </span>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight leading-tight text-balance">
              Ready to Transform Your{" "}
              <span className="text-gradient">Fleet Operations?</span>
            </h2>
            
            <p className="mt-6 text-lg text-muted-foreground text-pretty">
              Join hundreds of enterprise clients who trust NAVITREK for intelligent fleet management. Schedule a personalized demo and discover how we can optimize your transport operations.
            </p>
            
            <div className="mt-10 flex flex-col sm:flex-row items-start gap-4">
              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-primary-foreground bg-gradient-to-r from-emerald to-emerald-glow rounded-xl hover:opacity-90 transition-opacity glow-emerald"
              >
                Request Demo
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-foreground glass rounded-xl hover:bg-secondary/50 transition-colors"
              >
                <Phone className="h-5 w-5" />
                Speak to an Expert
              </Link>
            </div>
            
            {/* Trust Badge */}
            <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald" />
                No commitment required
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald" />
                Free consultation
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald" />
                Custom solutions
              </div>
            </div>
          </motion.div>
          
          {/* Right - Image Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="glass rounded-2xl p-6 glow-emerald">
              {/* Mobile App Preview */}
              <div className="relative h-64 rounded-xl overflow-hidden mb-6">
                <Image
                  src="/images/mobile-app.jpg"
                  alt="NAVITREK mobile fleet tracking app"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-graphite/60 to-transparent" />
              </div>
              
              {/* Stats */}
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-3 rounded-lg bg-secondary/50">
                  <p className="text-2xl font-bold text-emerald">500+</p>
                  <p className="text-xs text-muted-foreground">Clients</p>
                </div>
                <div className="text-center p-3 rounded-lg bg-secondary/50">
                  <p className="text-2xl font-bold text-gold">10K+</p>
                  <p className="text-xs text-muted-foreground">Vehicles</p>
                </div>
                <div className="text-center p-3 rounded-lg bg-secondary/50">
                  <p className="text-2xl font-bold text-emerald">24/7</p>
                  <p className="text-xs text-muted-foreground">Support</p>
                </div>
              </div>
            </div>
            
            {/* Floating Team Image */}
            <motion.div
              className="absolute -bottom-8 -left-8 w-32 h-32 rounded-xl overflow-hidden shadow-2xl hidden lg:block"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <Image
                src="/images/team-meeting.jpg"
                alt="NAVITREK team"
                fill
                className="object-cover"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
