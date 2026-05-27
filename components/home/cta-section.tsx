"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Phone } from "lucide-react"

export function CTASection() {
  return (
    <section className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald/10 via-background to-gold/5" />
      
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
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-3xl p-8 lg:p-16 text-center glow-emerald"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald/10 text-sm font-medium text-emerald mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald animate-pulse" />
            Get Started Today
          </span>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight leading-tight max-w-3xl mx-auto text-balance">
            Ready to Transform Your{" "}
            <span className="text-gradient">Fleet Operations?</span>
          </h2>
          
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Join hundreds of enterprise clients who trust NAVITREK for intelligent fleet management. Schedule a personalized demo and discover how we can optimize your transport operations.
          </p>
          
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-primary-foreground bg-gradient-to-r from-emerald to-emerald-glow rounded-xl hover:opacity-90 transition-opacity"
            >
              Request Demo
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-foreground bg-secondary/50 rounded-xl hover:bg-secondary transition-colors"
            >
              <Phone className="h-5 w-5" />
              Speak to an Expert
            </Link>
          </div>
          
          {/* Trust Badge */}
          <div className="mt-10 pt-10 border-t border-border/50 flex flex-wrap items-center justify-center gap-8 text-sm text-muted-foreground">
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
      </div>
    </section>
  )
}
