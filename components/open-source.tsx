"use client"

import { motion } from "framer-motion"
import { Star, GitFork, ArrowUpRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function OpenSource() {
  const repositories = [
    {
      name: "react-performance-toolkit",
      description: "A collection of tools and utilities for optimizing React application performance.",
      stars: 1245,
      forks: 187,
      language: "TypeScript",
      url: "https://github.com/",
    },
    {
      name: "node-microservices-starter",
      description: "A starter template for building microservices with Node.js, Express, and Docker.",
      stars: 876,
      forks: 134,
      language: "JavaScript",
      url: "https://github.com/",
    },
    {
      name: "graphql-schema-generator",
      description: "Automatically generate GraphQL schemas from your database models.",
      stars: 654,
      forks: 98,
      language: "TypeScript",
      url: "https://github.com/",
    },
    {
      name: "serverless-ai-pipeline",
      description: "A serverless framework for building AI processing pipelines on AWS.",
      stars: 432,
      forks: 67,
      language: "Python",
      url: "https://github.com/",
    },
  ]

  const languageColors: Record<string, string> = {
    TypeScript: "bg-blue-500",
    JavaScript: "bg-yellow-400",
    Python: "bg-green-500",
  }

  return (
    <section id="open-source" className="py-24">
      <div className="container px-4 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold mb-4">Open Source</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            I'm passionate about contributing to open source. Here are some of my popular projects.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {repositories.map((repo, index) => (
            <motion.div
              key={repo.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold">{repo.name}</h3>
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center">
                        <Star className="h-4 w-4 mr-1" />
                        <span>{repo.stars}</span>
                      </div>
                      <div className="flex items-center">
                        <GitFork className="h-4 w-4 mr-1" />
                        <span>{repo.forks}</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-4">{repo.description}</p>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center">
                      <span className={`h-3 w-3 rounded-full ${languageColors[repo.language]} mr-2`}></span>
                      <span className="text-sm">{repo.language}</span>
                    </div>
                    <Button asChild variant="ghost" size="sm">
                      <Link href={repo.url} target="_blank" rel="noopener noreferrer">
                        View Repository <ArrowUpRight className="ml-1 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button asChild variant="outline">
            <Link href="https://github.com/" target="_blank" rel="noopener noreferrer">
              View All Repositories <ArrowUpRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
