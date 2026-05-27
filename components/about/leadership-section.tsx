"use client"

import { motion } from "framer-motion"
import { Linkedin, Twitter, Mail } from "lucide-react"

const leadership = [
  {
    name: "Seruga Ben",
    title: "Founder & Managing Director",
    bio: "With over 15 years of experience in fleet management and logistics technology, Seruga founded NAVITREK with a vision to transform transport operations across Africa through intelligent telematics solutions.",
    initials: "SB",
  },
  {
    name: "Grace Wanjiru",
    title: "Chief Technology Officer",
    bio: "Leading our technology innovation with expertise in IoT, cloud architecture, and AI-driven analytics. Grace oversees the development of our enterprise fleet management platform.",
    initials: "GW",
  },
  {
    name: "Michael Ochieng",
    title: "Head of Operations",
    bio: "Ensuring operational excellence across all client deployments with 10+ years in transport logistics and fleet optimization. Michael manages our installation and support teams.",
    initials: "MO",
  },
  {
    name: "Sarah Mwangi",
    title: "Commercial Director",
    bio: "Driving strategic partnerships and client relationships with deep expertise in enterprise sales and logistics industry knowledge. Sarah leads our business development initiatives.",
    initials: "SM",
  },
]

export function LeadershipSection() {
  return (
    <section className="py-20 lg:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-graphite" />
      
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium text-muted-foreground mb-4">
            Our Team
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight">
            Leadership <span className="text-gradient">Team</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Meet the visionaries driving NAVITREK&apos;s mission to revolutionize fleet management
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {leadership.map((person, index) => (
            <motion.div
              key={person.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass rounded-2xl p-6 text-center group"
            >
              {/* Avatar */}
              <div className="w-24 h-24 mx-auto rounded-2xl bg-gradient-to-br from-emerald to-emerald-glow flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                <span className="text-2xl font-bold text-white">{person.initials}</span>
              </div>
              
              <h3 className="text-lg font-semibold text-foreground">{person.name}</h3>
              <p className="text-sm text-emerald font-medium mb-3">{person.title}</p>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">{person.bio}</p>
              
              {/* Social Links */}
              <div className="flex items-center justify-center gap-3">
                <a href="#" className="w-8 h-8 rounded-lg bg-secondary/50 flex items-center justify-center text-muted-foreground hover:text-emerald hover:bg-secondary transition-colors">
                  <Linkedin className="h-4 w-4" />
                </a>
                <a href="#" className="w-8 h-8 rounded-lg bg-secondary/50 flex items-center justify-center text-muted-foreground hover:text-emerald hover:bg-secondary transition-colors">
                  <Twitter className="h-4 w-4" />
                </a>
                <a href="#" className="w-8 h-8 rounded-lg bg-secondary/50 flex items-center justify-center text-muted-foreground hover:text-emerald hover:bg-secondary transition-colors">
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
