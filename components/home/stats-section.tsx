"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useEffect, useState } from "react"
import { Truck, MapPin, Fuel, Users } from "lucide-react"

const stats = [
  {
    icon: Truck,
    value: 15000,
    suffix: "+",
    label: "Vehicles Tracked",
    description: "Across all client fleets",
  },
  {
    icon: MapPin,
    value: 500,
    suffix: "+",
    label: "Enterprise Clients",
    description: "Trusted partnerships",
  },
  {
    icon: Fuel,
    value: 99.5,
    suffix: "%",
    label: "Fuel Accuracy",
    description: "Omnicomm precision",
  },
  {
    icon: Users,
    value: 24,
    suffix: "/7",
    label: "Support Available",
    description: "Always here to help",
  },
]

function AnimatedCounter({ value, suffix, inView }: { value: number; suffix: string; inView: boolean }) {
  const [count, setCount] = useState(0)
  
  useEffect(() => {
    if (!inView) return
    
    const duration = 2000
    const steps = 60
    const stepDuration = duration / steps
    const increment = value / steps
    
    let current = 0
    const timer = setInterval(() => {
      current += increment
      if (current >= value) {
        setCount(value)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current * 10) / 10)
      }
    }, stepDuration)
    
    return () => clearInterval(timer)
  }, [value, inView])
  
  return (
    <span>
      {value % 1 === 0 ? Math.floor(count).toLocaleString() : count.toFixed(1)}
      {suffix}
    </span>
  )
}

export function StatsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })
  
  return (
    <section ref={ref} className="py-20 lg:py-28 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />
      
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
            Powering <span className="text-gradient">Fleet Excellence</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Industry-leading metrics that demonstrate our commitment to quality
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-2xl p-6 lg:p-8 text-center group hover:glow-emerald transition-shadow"
              >
                <div className="w-12 h-12 lg:w-14 lg:h-14 mx-auto rounded-xl bg-emerald/10 flex items-center justify-center mb-4 group-hover:bg-emerald/20 transition-colors">
                  <Icon className="h-6 w-6 lg:h-7 lg:w-7 text-emerald" />
                </div>
                <p className="text-3xl lg:text-4xl font-bold text-foreground mb-2">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} inView={isInView} />
                </p>
                <p className="text-sm lg:text-base font-medium text-foreground mb-1">
                  {stat.label}
                </p>
                <p className="text-xs text-muted-foreground">
                  {stat.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
