"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown, MapPin, Fuel, Camera, Wrench, CreditCard, Headphones } from "lucide-react"

const faqCategories = [
  {
    icon: MapPin,
    title: "GPS Tracking",
    faqs: [
      {
        question: "How accurate is your GPS tracking?",
        answer: "Our GPS tracking systems provide real-time location data with updates every 10 seconds and accuracy within 2.5 meters under optimal conditions. We use multi-constellation satellite technology (GPS, GLONASS, Galileo) for maximum reliability.",
      },
      {
        question: "Can I track my vehicles in remote areas?",
        answer: "Yes, our tracking devices support multiple network protocols including 2G, 3G, 4G LTE, and satellite connectivity options for remote areas. We also offer devices with extended offline storage that sync when connectivity is restored.",
      },
      {
        question: "How long is the trip history stored?",
        answer: "We store complete trip history for 365 days on our cloud platform. You can access historical data, generate reports, and export data at any time. Extended storage options are available for enterprise clients.",
      },
    ],
  },
  {
    icon: Fuel,
    title: "Fuel Monitoring",
    faqs: [
      {
        question: "How accurate are your fuel sensors?",
        answer: "We use Omnicomm fuel level sensors with industry-leading 99.5% accuracy. These sensors can detect fuel level changes as small as 0.5 liters, making them ideal for detecting theft and monitoring consumption.",
      },
      {
        question: "Can the system detect fuel theft?",
        answer: "Absolutely. Our system provides instant alerts for any unauthorized fuel drainage. It can detect sudden drops in fuel level, track refueling events, and generate detailed reports comparing fuel purchases with actual consumption.",
      },
      {
        question: "What types of tanks are compatible?",
        answer: "Our fuel sensors are compatible with virtually all tank types including metal, plastic, and composite tanks. We provide custom calibration for tanks of any shape or size up to 2000 liters capacity.",
      },
    ],
  },
  {
    icon: Camera,
    title: "Dash Cameras",
    faqs: [
      {
        question: "How does the AI driver monitoring work?",
        answer: "Our AI-powered cameras use computer vision to detect driver behaviors including distraction, fatigue, phone usage, smoking, and seatbelt violations in real-time. Alerts are sent instantly to fleet managers.",
      },
      {
        question: "How long is video footage stored?",
        answer: "Standard cloud storage includes 30 days of event-triggered clips and continuous recording. Extended storage plans are available. Local SD card storage can hold 3-7 days of continuous footage depending on resolution.",
      },
      {
        question: "Can I access footage remotely?",
        answer: "Yes, you can access live video streaming and recorded footage from anywhere through our web platform or mobile app. Footage can be downloaded, shared, and exported for insurance or training purposes.",
      },
    ],
  },
  {
    icon: Wrench,
    title: "Installation & Hardware",
    faqs: [
      {
        question: "How long does installation take?",
        answer: "Basic GPS tracker installation takes 30-60 minutes per vehicle. Full telematics installation with fuel sensors and cameras typically takes 2-4 hours. We offer on-site installation services or can guide your technicians.",
      },
      {
        question: "Do I need to modify my vehicles?",
        answer: "Our devices are designed for non-invasive installation. GPS trackers connect to the vehicle&apos;s power supply with no permanent modifications. Fuel sensors are installed in the tank&apos;s existing fuel sender opening.",
      },
      {
        question: "What warranty do you offer?",
        answer: "All hardware comes with a 2-year manufacturer warranty. Extended warranty options are available. We also provide free replacement for any device that fails under normal operating conditions during the warranty period.",
      },
    ],
  },
  {
    icon: CreditCard,
    title: "Pricing & Plans",
    faqs: [
      {
        question: "How is pricing structured?",
        answer: "We offer flexible pricing based on your fleet size and required features. Plans include hardware costs (one-time or lease), monthly subscription fees, and optional add-ons. Contact us for a custom quote tailored to your needs.",
      },
      {
        question: "Are there any long-term contracts?",
        answer: "We offer both monthly and annual subscription options. Annual plans include a discount. There are no lock-in contracts for monthly subscribers—you can upgrade, downgrade, or cancel with 30 days notice.",
      },
      {
        question: "What&apos;s included in the subscription?",
        answer: "Subscriptions include access to our fleet management platform, mobile apps, customer support, software updates, cloud storage, and standard reporting. Premium plans include advanced analytics, API access, and priority support.",
      },
    ],
  },
  {
    icon: Headphones,
    title: "Support & Training",
    faqs: [
      {
        question: "What support options are available?",
        answer: "We provide 24/7 technical support via phone, email, and WhatsApp. Enterprise clients receive dedicated account managers. Our support team includes certified technicians who can assist with hardware and software issues.",
      },
      {
        question: "Do you provide training?",
        answer: "Yes, we offer comprehensive training for all clients including platform tutorials, best practices workshops, and administrator training. Online training resources, video guides, and documentation are available anytime.",
      },
      {
        question: "How quickly can issues be resolved?",
        answer: "Critical issues are addressed within 1 hour. Standard support requests are typically resolved within 24 hours. Hardware issues may require on-site visits, which are scheduled within 48 hours in most areas.",
      },
    ],
  },
]

export function FAQAccordion() {
  const [openItems, setOpenItems] = useState<string[]>([])

  const toggleItem = (id: string) => {
    setOpenItems(prev =>
      prev.includes(id)
        ? prev.filter(item => item !== id)
        : [...prev, id]
    )
  }

  return (
    <section className="py-16 lg:py-24 bg-graphite">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="space-y-8">
          {faqCategories.map((category, categoryIndex) => {
            const Icon = category.icon
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: categoryIndex * 0.1 }}
                className="glass rounded-2xl overflow-hidden"
              >
                {/* Category Header */}
                <div className="flex items-center gap-3 p-6 border-b border-border/50">
                  <div className="w-10 h-10 rounded-lg bg-emerald/10 flex items-center justify-center">
                    <Icon className="h-5 w-5 text-emerald" />
                  </div>
                  <h2 className="text-lg font-semibold text-foreground">{category.title}</h2>
                </div>

                {/* FAQ Items */}
                <div className="divide-y divide-border/50">
                  {category.faqs.map((faq, faqIndex) => {
                    const itemId = `${categoryIndex}-${faqIndex}`
                    const isOpen = openItems.includes(itemId)

                    return (
                      <div key={itemId}>
                        <button
                          onClick={() => toggleItem(itemId)}
                          className="w-full flex items-center justify-between gap-4 p-6 text-left hover:bg-secondary/30 transition-colors"
                        >
                          <span className="font-medium text-foreground">{faq.question}</span>
                          <ChevronDown
                            className={`h-5 w-5 text-muted-foreground flex-shrink-0 transition-transform ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        <AnimatePresence>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              className="overflow-hidden"
                            >
                              <div className="px-6 pb-6">
                                <p className="text-muted-foreground leading-relaxed">
                                  {faq.answer}
                                </p>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    )
                  })}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
