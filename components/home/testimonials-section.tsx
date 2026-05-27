"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react"

const testimonials = [
  {
    quote: "NAVITREK transformed our fleet operations. We reduced fuel costs by 28% in the first quarter and gained complete visibility into our 200+ vehicle fleet. The real-time tracking and fuel monitoring are game-changers.",
    author: "Robert Mukasa",
    title: "Fleet Director",
    company: "TransUganda Logistics",
    rating: 5,
  },
  {
    quote: "The precision of their Omnicomm fuel sensors is remarkable. We detected and eliminated fuel theft that was costing us millions annually. Their support team is responsive and truly understands fleet operations.",
    author: "Grace Nakamya",
    title: "Operations Manager",
    company: "Kampala Construction Ltd",
    rating: 5,
  },
  {
    quote: "Implementing NAVITREK&apos;s AI dash cameras improved our driver safety scores by 45%. The intelligent alerts and coaching tools have made our fleet safer and more efficient than ever.",
    author: "David Ssekandi",
    title: "Safety & Compliance Head",
    company: "PetroHaul Uganda",
    rating: 5,
  },
  {
    quote: "As a growing logistics company, we needed a scalable solution. NAVITREK&apos;s platform grew with us from 50 to 500 vehicles seamlessly. Their enterprise features are truly world-class.",
    author: "Sarah Namutebi",
    title: "CEO",
    company: "SwiftMove Distribution",
    rating: 5,
  },
]

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  
  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length)
  }
  
  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }
  
  return (
    <section className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-graphite" />
      
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium text-muted-foreground mb-4">
            Client Success Stories
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight">
            Trusted by <span className="text-gradient">Industry Leaders</span>
          </h2>
        </motion.div>

        {/* Testimonial Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
            className="glass rounded-2xl p-8 lg:p-12"
          >
            {/* Quote Icon */}
            <div className="w-12 h-12 rounded-xl bg-emerald/10 flex items-center justify-center mb-6">
              <Quote className="h-6 w-6 text-emerald" />
            </div>
            
            {/* Rating */}
            <div className="flex items-center gap-1 mb-6">
              {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                <Star key={i} className="h-5 w-5 text-gold fill-gold" />
              ))}
            </div>
            
            {/* Quote */}
            <blockquote className="text-lg lg:text-xl text-foreground leading-relaxed mb-8">
              &ldquo;{testimonials[activeIndex].quote}&rdquo;
            </blockquote>
            
            {/* Author */}
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald to-emerald-glow flex items-center justify-center">
                <span className="text-white font-semibold">
                  {testimonials[activeIndex].author.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              <div>
                <p className="font-semibold text-foreground">{testimonials[activeIndex].author}</p>
                <p className="text-sm text-muted-foreground">
                  {testimonials[activeIndex].title}, {testimonials[activeIndex].company}
                </p>
              </div>
            </div>
          </motion.div>
          
          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prevTestimonial}
              className="w-12 h-12 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            
            {/* Dots */}
            <div className="flex items-center gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    index === activeIndex ? "bg-emerald w-6" : "bg-muted-foreground/30"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
            
            <button
              onClick={nextTestimonial}
              className="w-12 h-12 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
