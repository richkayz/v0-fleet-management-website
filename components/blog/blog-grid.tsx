"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Clock, ArrowRight, Tag } from "lucide-react"

const blogPosts = [
  {
    id: 1,
    title: "The Future of Fleet Management: AI and Predictive Analytics",
    excerpt: "Discover how artificial intelligence is transforming fleet operations with predictive maintenance, route optimization, and driver behavior analysis.",
    category: "Technology",
    readTime: "8 min read",
    date: "Jan 15, 2024",
    featured: true,
  },
  {
    id: 2,
    title: "How to Reduce Fuel Costs by 25% with Precision Monitoring",
    excerpt: "Learn practical strategies for implementing fuel monitoring systems that deliver measurable savings and eliminate theft.",
    category: "Fuel Intelligence",
    readTime: "6 min read",
    date: "Jan 10, 2024",
    featured: false,
  },
  {
    id: 3,
    title: "Driver Safety Best Practices: AI Dash Cameras in Action",
    excerpt: "Real-world case studies showing how AI-powered dash cameras have improved driver safety scores and reduced accidents.",
    category: "Safety",
    readTime: "7 min read",
    date: "Jan 5, 2024",
    featured: false,
  },
  {
    id: 4,
    title: "GPS Tracking ROI: Measuring the Impact on Your Fleet",
    excerpt: "A comprehensive guide to calculating the return on investment from GPS tracking systems and telematics platforms.",
    category: "Business",
    readTime: "5 min read",
    date: "Dec 28, 2023",
    featured: false,
  },
  {
    id: 5,
    title: "Cold Chain Logistics: Temperature Monitoring Solutions",
    excerpt: "Essential strategies for maintaining product integrity in cold chain transport with real-time temperature monitoring.",
    category: "Logistics",
    readTime: "6 min read",
    date: "Dec 20, 2023",
    featured: false,
  },
  {
    id: 6,
    title: "Fleet Compliance: Navigating Transport Regulations",
    excerpt: "Stay compliant with transport regulations using automated tracking, documentation, and reporting systems.",
    category: "Compliance",
    readTime: "8 min read",
    date: "Dec 15, 2023",
    featured: false,
  },
]

export function BlogGrid() {
  const featuredPost = blogPosts.find(post => post.featured)
  const regularPosts = blogPosts.filter(post => !post.featured)

  return (
    <section className="py-16 lg:py-24 bg-graphite">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Featured Post */}
        {featuredPost && (
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <Link href="#" className="group block glass rounded-2xl p-8 lg:p-12 hover:bg-secondary/30 transition-colors">
              <div className="flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-12">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="px-3 py-1 text-xs font-medium text-emerald bg-emerald/10 rounded-full">
                      Featured
                    </span>
                    <span className="px-3 py-1 text-xs font-medium text-muted-foreground bg-secondary/50 rounded-full">
                      {featuredPost.category}
                    </span>
                  </div>
                  <h2 className="text-2xl lg:text-3xl font-bold text-foreground group-hover:text-emerald transition-colors mb-4">
                    {featuredPost.title}
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {featuredPost.excerpt}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span>{featuredPost.date}</span>
                    <span className="w-1 h-1 rounded-full bg-muted-foreground" />
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {featuredPost.readTime}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-emerald font-medium group-hover:gap-3 transition-all">
                  Read Article
                  <ArrowRight className="h-5 w-5" />
                </div>
              </div>
            </Link>
          </motion.article>
        )}

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {regularPosts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Link href="#" className="group block glass rounded-2xl p-6 h-full hover:bg-secondary/30 transition-colors">
                <div className="flex items-center gap-2 mb-4">
                  <Tag className="h-4 w-4 text-emerald" />
                  <span className="text-xs font-medium text-muted-foreground">
                    {post.category}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-foreground group-hover:text-emerald transition-colors mb-3">
                  {post.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  {post.excerpt}
                </p>
                <div className="flex items-center gap-4 text-xs text-muted-foreground mt-auto">
                  <span>{post.date}</span>
                  <span className="w-1 h-1 rounded-full bg-muted-foreground" />
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {post.readTime}
                  </span>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
