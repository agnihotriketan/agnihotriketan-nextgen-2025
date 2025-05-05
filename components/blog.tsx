"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export default function Blog() {
  const blogPosts = [
    {
      id: 1,
      title: "Building Scalable Microservices with Node.js",
      excerpt: "Learn how to design and implement scalable microservices architecture using Node.js and Docker.",
      date: "May 2, 2025",
      category: "Architecture",
      image: "/placeholder.svg?height=300&width=500",
      url: "#",
    },
    {
      id: 2,
      title: "The Future of Web Development with AI",
      excerpt: "Exploring how AI is transforming web development and what developers need to know to stay ahead.",
      date: "April 15, 2025",
      category: "AI",
      image: "/placeholder.svg?height=300&width=500",
      url: "#",
    },
    {
      id: 3,
      title: "Advanced TypeScript Patterns for Enterprise Applications",
      excerpt:
        "Discover advanced TypeScript patterns and techniques to build more maintainable enterprise applications.",
      date: "March 28, 2025",
      category: "TypeScript",
      image: "/placeholder.svg?height=300&width=500",
      url: "#",
    },
  ]

  return (
    <section id="blog" className="py-24">
      <div className="container px-4 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold mb-4">Blog</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Thoughts, insights, and tutorials on software development, technology trends, and best practices.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full overflow-hidden hover:shadow-md transition-shadow">
                <div className="relative h-48 w-full">
                  <Image src={post.image || "/placeholder.svg"} alt={post.title} fill className="object-cover" />
                </div>
                <CardContent className="p-6">
                  <div className="mb-3">
                    <Badge>{post.category}</Badge>
                    <span className="text-sm text-muted-foreground ml-2">{post.date}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">{post.title}</h3>
                  <p className="text-muted-foreground mb-4">{post.excerpt}</p>
                  <Link href={post.url} className="text-primary font-medium inline-flex items-center hover:underline">
                    Read More <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button asChild>
            <Link href="/blog">
              View All Articles <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
