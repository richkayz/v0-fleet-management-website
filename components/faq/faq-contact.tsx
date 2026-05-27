"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { MessageCircle, ArrowRight } from "lucide-react"

export function FAQContact() {
  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-2xl p-8 lg:p-12 text-center max-w-3xl mx-auto"
        >
          <div className="w-14 h-14 mx-auto rounded-xl bg-emerald/10 flex items-center justify-center mb-6">
            <MessageCircle className="h-7 w-7 text-emerald" />
          </div>
          
          <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-4">
            Still Have Questions?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
            Can&apos;t find the answer you&apos;re looking for? Our team is ready to help with any questions about our fleet management solutions.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-primary-foreground bg-gradient-to-r from-emerald to-emerald-glow rounded-xl hover:opacity-90 transition-opacity"
            >
              Contact Support
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="https://wa.me/254700000000"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-foreground glass rounded-xl hover:bg-secondary/50 transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
