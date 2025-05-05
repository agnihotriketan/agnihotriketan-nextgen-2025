"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function About() {
  const achievements = [
    { title: "Years Experience", value: "11+" },
    { title: "Projects Completed", value: "50+" },
    { title: "Books Authored", value: "1" },
    { title: "Happy Clients", value: "100+" },
  ]

  return (
    <section id="about" className="py-24 bg-muted/30">
      <div className="container px-4 mx-auto">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="w-full md:w-1/2"
          >
            <div className="relative aspect-square max-w-md mx-auto md:mx-0 overflow-hidden rounded-2xl">
              <Image src="/placeholder.svg?height=600&width=600" alt="Ketan's profile" fill className="object-cover" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="w-full md:w-1/2"
          >
            <h2 className="text-3xl font-bold mb-6">About Me</h2>
            <p className="text-lg text-muted-foreground mb-6">
              I'm a senior full-stack software engineer and technology consultant with over 11 years of experience
              building scalable applications and solving complex technical challenges.
            </p>
            <p className="text-lg text-muted-foreground mb-6">
              I've worked with startups and enterprises across various industries, helping them build robust software
              solutions, optimize their development processes, and scale their technical teams.
            </p>
            <p className="text-lg text-muted-foreground mb-8">
              I'm also the author of a technical book on modern web development and regularly contribute to open-source
              projects.
            </p>

            <div className="flex flex-wrap gap-2 mb-8">
              <Badge>JavaScript</Badge>
              <Badge>TypeScript</Badge>
              <Badge>React</Badge>
              <Badge>Node.js</Badge>
              <Badge>Next.js</Badge>
              <Badge>GraphQL</Badge>
              <Badge>AWS</Badge>
              <Badge>Docker</Badge>
              <Badge>Kubernetes</Badge>
              <Badge>System Design</Badge>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {achievements.map((item, index) => (
                <Card key={index}>
                  <CardContent className="p-4 text-center">
                    <p className="text-3xl font-bold">{item.value}</p>
                    <p className="text-sm text-muted-foreground">{item.title}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
