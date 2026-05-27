"use client"

import { motion } from "framer-motion"

export function ContactHero() {
  return (
    <section className="relative pt-24 lg:pt-32 pb-16 lg:pb-20 overflow-hidden">
      <div className="absolute inset-0 bg-background">
        <motion.div
          className="absolute top-1/3 right-1/4 w-96 h-96 rounded-full bg-emerald/5 blur-3xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-4xl mx-auto"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium text-muted-foreground mb-6">
            Get In Touch
          </span>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground tracking-tight leading-tight text-balance">
            Let&apos;s Transform Your{" "}
            <span className="text-gradient">Fleet Operations</span>
          </h1>
          
          <p className="mt-6 text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto text-pretty">
            Ready to optimize your fleet? Contact our team of experts for a personalized consultation and discover how NAVITREK can drive your transport operations forward.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
