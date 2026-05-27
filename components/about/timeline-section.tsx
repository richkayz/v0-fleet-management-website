"use client"

import { motion } from "framer-motion"

const milestones = [
  {
    year: "2018",
    title: "Company Founded",
    description: "NAVITREK Solutions Ltd was established with a vision to transform fleet management in East Africa.",
  },
  {
    year: "2019",
    title: "Omnicomm Partnership",
    description: "Became an authorized distributor of Omnicomm fuel monitoring systems, bringing 99.5% accuracy to our clients.",
  },
  {
    year: "2020",
    title: "100 Enterprise Clients",
    description: "Reached the milestone of 100 enterprise clients across logistics, construction, and corporate sectors.",
  },
  {
    year: "2021",
    title: "AI Dash Cameras Launch",
    description: "Introduced AI-powered dash camera solutions with driver behavior analysis and collision detection.",
  },
  {
    year: "2022",
    title: "Regional Expansion",
    description: "Expanded operations to Uganda, Tanzania, and Rwanda, serving clients across East Africa.",
  },
  {
    year: "2023",
    title: "15,000+ Vehicles",
    description: "Surpassed 15,000 vehicles under management with 500+ enterprise clients trusting our platform.",
  },
  {
    year: "2024",
    title: "Next-Gen Platform",
    description: "Launched our next-generation fleet intelligence platform with enhanced AI capabilities and predictive analytics.",
  },
]

export function TimelineSection() {
  return (
    <section className="py-20 lg:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-background" />
      
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium text-muted-foreground mb-4">
            Our Journey
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight">
            Building the <span className="text-gradient">Future of Fleet</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Line */}
          <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-0.5 bg-border lg:-translate-x-0.5" />
          
          <div className="space-y-8 lg:space-y-12">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative flex flex-col lg:flex-row gap-4 lg:gap-8 ${
                  index % 2 === 0 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Dot */}
                <div className="absolute left-4 lg:left-1/2 w-3 h-3 rounded-full bg-emerald -translate-x-1.5 lg:-translate-x-1.5 mt-2 lg:mt-0 lg:top-1/2 lg:-translate-y-1/2 z-10" />
                
                {/* Content */}
                <div className={`flex-1 pl-10 lg:pl-0 ${index % 2 === 0 ? "lg:pr-16 lg:text-right" : "lg:pl-16"}`}>
                  <div className={`glass rounded-xl p-6 ${index % 2 === 0 ? "lg:ml-auto" : ""} max-w-md`}>
                    <span className="text-sm font-bold text-emerald">{milestone.year}</span>
                    <h3 className="text-lg font-semibold text-foreground mt-1">{milestone.title}</h3>
                    <p className="text-sm text-muted-foreground mt-2">{milestone.description}</p>
                  </div>
                </div>
                
                {/* Spacer for alternating layout */}
                <div className="hidden lg:block flex-1" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
