"use client"

import { motion } from "framer-motion"
import { MapPin, Phone, Mail, Clock, MessageCircle, Calendar } from "lucide-react"

const contactDetails = [
  {
    icon: MapPin,
    title: "Visit Our Office",
    details: ["Westlands, Nairobi", "Kenya"],
  },
  {
    icon: Phone,
    title: "Call Us",
    details: ["+254 700 000 000", "+254 711 000 000"],
  },
  {
    icon: Mail,
    title: "Email Us",
    details: ["info@navitreksolutions.com", "support@navitreksolutions.com"],
  },
  {
    icon: Clock,
    title: "Business Hours",
    details: ["Monday - Friday: 8:00 AM - 6:00 PM", "Saturday: 9:00 AM - 1:00 PM"],
  },
]

export function ContactInfo() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="space-y-8"
    >
      {/* Contact Details */}
      <div className="space-y-6">
        {contactDetails.map((item, index) => {
          const Icon = item.icon
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex items-start gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-emerald/10 flex items-center justify-center flex-shrink-0">
                <Icon className="h-5 w-5 text-emerald" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                {item.details.map((detail, i) => (
                  <p key={i} className="text-sm text-muted-foreground">{detail}</p>
                ))}
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Quick Actions */}
      <div className="space-y-4">
        <h3 className="font-semibold text-foreground">Quick Actions</h3>
        
        {/* WhatsApp CTA */}
        <a
          href="https://wa.me/254700000000?text=Hello%20NAVITREK%2C%20I%20would%20like%20to%20inquire%20about%20your%20fleet%20management%20solutions."
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-4 p-4 glass rounded-xl hover:bg-secondary/30 transition-colors group"
        >
          <div className="w-12 h-12 rounded-xl bg-[#25D366]/20 flex items-center justify-center">
            <MessageCircle className="h-5 w-5 text-[#25D366]" />
          </div>
          <div>
            <p className="font-medium text-foreground group-hover:text-emerald transition-colors">
              Chat on WhatsApp
            </p>
            <p className="text-sm text-muted-foreground">Get instant support</p>
          </div>
        </a>

        {/* Schedule Consultation */}
        <a
          href="#"
          className="flex items-center gap-4 p-4 glass rounded-xl hover:bg-secondary/30 transition-colors group"
        >
          <div className="w-12 h-12 rounded-xl bg-gold/20 flex items-center justify-center">
            <Calendar className="h-5 w-5 text-gold" />
          </div>
          <div>
            <p className="font-medium text-foreground group-hover:text-emerald transition-colors">
              Schedule Consultation
            </p>
            <p className="text-sm text-muted-foreground">Book a 30-min demo call</p>
          </div>
        </a>
      </div>

      {/* Support Note */}
      <div className="glass rounded-xl p-6">
        <h3 className="font-semibold text-foreground mb-2">24/7 Support Available</h3>
        <p className="text-sm text-muted-foreground">
          Our dedicated support team is available around the clock to assist with any urgent fleet management needs. For emergency support, call our hotline directly.
        </p>
      </div>
    </motion.div>
  )
}
