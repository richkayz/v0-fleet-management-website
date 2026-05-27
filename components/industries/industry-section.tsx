"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Check, ArrowRight } from "lucide-react"

interface IndustrySectionProps {
  id: string
  title: string
  description: string
  features: string[]
  stats: { value: string; label: string }[]
  color: "emerald" | "gold"
  reversed?: boolean
}

export function IndustrySection({
  id,
  title,
  description,
  features,
  stats,
  color,
  reversed = false,
}: IndustrySectionProps) {
  const isEmerald = color === "emerald"
  
  return (
    <section
      id={id}
      className={`py-20 lg:py-28 relative overflow-hidden scroll-mt-20 ${
        reversed ? "bg-graphite" : "bg-background"
      }`}
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${
          reversed ? "lg:flex-row-reverse" : ""
        }`}>
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: reversed ? 30 : -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className={reversed ? "lg:order-2" : ""}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
              {title.split(" ").slice(0, -1).join(" ")}{" "}
              <span className="text-gradient">{title.split(" ").slice(-1)}</span>
            </h2>
            
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              {description}
            </p>

            {/* Stats */}
            <div className="mt-8 flex items-center gap-8">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className={`text-2xl font-bold ${isEmerald ? "text-emerald" : "text-gold"}`}>
                    {stat.value}
                  </p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>

            <Link
              href="/contact"
              className={`mt-8 inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-xl hover:opacity-90 transition-opacity ${
                isEmerald
                  ? "text-primary-foreground bg-gradient-to-r from-emerald to-emerald-glow"
                  : "text-accent-foreground bg-gradient-to-r from-gold to-gold-muted"
              }`}
            >
              Learn More
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>

          {/* Features */}
          <motion.div
            initial={{ opacity: 0, x: reversed ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className={`glass rounded-2xl p-6 lg:p-8 ${reversed ? "lg:order-1" : ""}`}
          >
            <h3 className="text-lg font-semibold text-foreground mb-6">Key Features</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-start gap-3 p-3 rounded-lg bg-secondary/30"
                >
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                    isEmerald ? "bg-emerald/20" : "bg-gold/20"
                  }`}>
                    <Check className={`h-3 w-3 ${isEmerald ? "text-emerald" : "text-gold"}`} />
                  </div>
                  <span className="text-sm text-foreground">{feature}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
