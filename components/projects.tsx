"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowUpRight, Github } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function Projects() {
  const [activeTab, setActiveTab] = useState("all")

  const projects = [
    {
      id: 1,
      title: "E-commerce Platform",
      description:
        "A full-featured e-commerce platform with payment processing, inventory management, and analytics dashboard.",
      image: "/placeholder.svg?height=400&width=600",
      tags: ["Next.js", "Node.js", "MongoDB", "Stripe"],
      category: "web",
      demoUrl: "#",
      githubUrl: "#",
    },
    {
      id: 2,
      title: "AI-Powered Content Generator",
      description: "An application that uses AI to generate marketing content, blog posts, and social media updates.",
      image: "/placeholder.svg?height=400&width=600",
      tags: ["React", "Python", "OpenAI", "FastAPI"],
      category: "ai",
      demoUrl: "#",
      githubUrl: "#",
    },
    {
      id: 3,
      title: "Real-time Collaboration Tool",
      description:
        "A collaborative workspace for teams with real-time document editing, task management, and video conferencing.",
      image: "/placeholder.svg?height=400&width=600",
      tags: ["React", "WebSockets", "Node.js", "PostgreSQL"],
      category: "web",
      demoUrl: "#",
      githubUrl: "#",
    },
    {
      id: 4,
      title: "Blockchain Analytics Dashboard",
      description: "A dashboard for analyzing blockchain transactions, token movements, and market trends.",
      image: "/placeholder.svg?height=400&width=600",
      tags: ["Vue.js", "Web3.js", "Express", "D3.js"],
      category: "blockchain",
      demoUrl: "#",
      githubUrl: "#",
    },
  ]

  const filteredProjects = activeTab === "all" ? projects : projects.filter((project) => project.category === activeTab)

  return (
    <section id="projects" className="py-24">
      <div className="container px-4 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold mb-4">Featured Projects</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A selection of my recent work across various domains and technologies.
          </p>
        </motion.div>

        <Tabs defaultValue="all" value={activeTab} onValueChange={setActiveTab} className="mb-12">
          <div className="flex justify-center">
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="web">Web Apps</TabsTrigger>
              <TabsTrigger value="ai">AI Projects</TabsTrigger>
              <TabsTrigger value="blockchain">Blockchain</TabsTrigger>
            </TabsList>
          </div>
        </Tabs>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="overflow-hidden h-full transition-all hover:shadow-lg">
                <div className="relative h-60 w-full">
                  <Image src={project.image || "/placeholder.svg"} alt={project.title} fill className="object-cover" />
                </div>
                <CardContent className="p-6">
                  <div className="flex flex-wrap gap-2 mb-3">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                  <p className="text-muted-foreground mb-4">{project.description}</p>
                  <div className="flex gap-4">
                    <Button asChild size="sm" variant="outline">
                      <Link href={project.githubUrl}>
                        <Github className="mr-2 h-4 w-4" /> Code
                      </Link>
                    </Button>
                    <Button asChild size="sm">
                      <Link href={project.demoUrl}>
                        Live Demo <ArrowUpRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button asChild variant="outline" size="lg">
            <Link href="https://github.com/" target="_blank">
              View More on GitHub <Github className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
