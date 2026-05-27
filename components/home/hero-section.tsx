"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Play, MapPin, Fuel, Gauge, Shield } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 lg:pt-20">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-background">
        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}
        />
        
        {/* Animated Orbs */}
        <motion.div
          className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-emerald/5 blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-1/4 left-1/4 w-80 h-80 rounded-full bg-gold/5 blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.4, 0.2],
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-emerald animate-pulse" />
              <span className="text-sm font-medium text-muted-foreground">Enterprise Fleet Intelligence</span>
            </motion.div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-foreground leading-[1.1] text-balance">
              Intelligent Fleet Management for{" "}
              <span className="text-gradient">Modern Transport</span>{" "}
              Operations
            </h1>

            <p className="mt-6 text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto lg:mx-0 text-pretty">
              NAVITREK Solutions Ltd delivers advanced GPS tracking, fuel intelligence, AI-powered telematics, dash camera systems, and fleet optimization technologies designed for logistics companies, transport operators, and enterprise fleets.
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 lg:mt-10 flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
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
                <Play className="h-5 w-5" />
                Speak to an Expert
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="mt-10 pt-10 border-t border-border/50">
              <p className="text-sm text-muted-foreground mb-4">Trusted by industry leaders</p>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-8">
                <div className="text-center">
                  <p className="text-2xl lg:text-3xl font-bold text-foreground">99.5%</p>
                  <p className="text-xs text-muted-foreground">Fuel Accuracy</p>
                </div>
                <div className="w-px h-10 bg-border hidden sm:block" />
                <div className="text-center">
                  <p className="text-2xl lg:text-3xl font-bold text-foreground">500+</p>
                  <p className="text-xs text-muted-foreground">Fleet Clients</p>
                </div>
                <div className="w-px h-10 bg-border hidden sm:block" />
                <div className="text-center">
                  <p className="text-2xl lg:text-3xl font-bold text-foreground">24/7</p>
                  <p className="text-xs text-muted-foreground">Live Support</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Dashboard Preview */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="relative">
              {/* Main Dashboard Card */}
              <div className="glass rounded-2xl p-6 lg:p-8 glow-emerald">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-sm text-muted-foreground">Fleet Overview</p>
                    <p className="text-xl font-semibold text-foreground">Live Dashboard</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald animate-pulse" />
                    <span className="text-xs text-emerald font-medium">LIVE</span>
                  </div>
                </div>

                {/* Map Placeholder */}
                <div className="relative h-48 lg:h-56 rounded-xl bg-secondary/50 overflow-hidden mb-6">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative">
                      {/* Animated Routes */}
                      <svg className="w-full h-full absolute inset-0" viewBox="0 0 300 200">
                        <motion.path
                          d="M 30 150 Q 80 80 150 100 T 270 50"
                          stroke="url(#routeGradient)"
                          strokeWidth="2"
                          fill="none"
                          strokeDasharray="5,5"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                        <defs>
                          <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#22c55e" />
                            <stop offset="100%" stopColor="#10b981" />
                          </linearGradient>
                        </defs>
                      </svg>
                      
                      {/* Vehicle Markers */}
                      <motion.div
                        className="absolute top-8 left-12 w-8 h-8 rounded-full bg-emerald flex items-center justify-center shadow-lg"
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <MapPin className="h-4 w-4 text-white" />
                      </motion.div>
                      <motion.div
                        className="absolute top-16 right-16 w-8 h-8 rounded-full bg-gold flex items-center justify-center shadow-lg"
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                      >
                        <MapPin className="h-4 w-4 text-graphite" />
                      </motion.div>
                      <motion.div
                        className="absolute bottom-8 left-1/2 w-8 h-8 rounded-full bg-emerald flex items-center justify-center shadow-lg"
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                      >
                        <MapPin className="h-4 w-4 text-white" />
                      </motion.div>
                    </div>
                  </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="p-4 rounded-xl bg-secondary/50">
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin className="h-4 w-4 text-emerald" />
                      <span className="text-xs text-muted-foreground">Vehicles</span>
                    </div>
                    <p className="text-xl font-bold text-foreground">247</p>
                  </div>
                  <div className="p-4 rounded-xl bg-secondary/50">
                    <div className="flex items-center gap-2 mb-2">
                      <Fuel className="h-4 w-4 text-gold" />
                      <span className="text-xs text-muted-foreground">Fuel</span>
                    </div>
                    <p className="text-xl font-bold text-foreground">89%</p>
                  </div>
                  <div className="p-4 rounded-xl bg-secondary/50">
                    <div className="flex items-center gap-2 mb-2">
                      <Gauge className="h-4 w-4 text-emerald" />
                      <span className="text-xs text-muted-foreground">Active</span>
                    </div>
                    <p className="text-xl font-bold text-foreground">198</p>
                  </div>
                </div>
              </div>

              {/* Floating Card - Fuel Alert */}
              <motion.div
                className="absolute -left-4 lg:-left-8 top-1/4 glass rounded-xl p-4 shadow-xl max-w-[180px]"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gold/20 flex items-center justify-center">
                    <Fuel className="h-5 w-5 text-gold" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Fuel Alert</p>
                    <p className="text-sm font-semibold text-foreground">-15L detected</p>
                  </div>
                </div>
              </motion.div>

              {/* Floating Card - Driver Score */}
              <motion.div
                className="absolute -right-4 lg:-right-8 bottom-1/4 glass rounded-xl p-4 shadow-xl max-w-[180px]"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2 }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-emerald/20 flex items-center justify-center">
                    <Shield className="h-5 w-5 text-emerald" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Driver Score</p>
                    <p className="text-sm font-semibold text-emerald">94/100</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  )
}
