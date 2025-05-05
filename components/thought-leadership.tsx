"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, BookOpen, Mic, Lightbulb } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function ThoughtLeadership() {
  const newsletters = [
    {
      title: "The Future of Web Development",
      date: "May 2025",
      excerpt: "Exploring emerging trends and technologies that will shape the future of web development.",
      url: "#",
    },
    {
      title: "Building Resilient Systems",
      date: "April 2025",
      excerpt: "Strategies and patterns for building systems that can withstand failures and scale effectively.",
      url: "#",
    },
    {
      title: "AI in Software Development",
      date: "March 2025",
      excerpt: "How AI is transforming the software development lifecycle and what it means for developers.",
      url: "#",
    },
  ]

  const talks = [
    {
      title: "Scaling Microservices Architecture",
      event: "TechConf 2025",
      date: "June 2025",
      image: "/placeholder.svg?height=200&width=300",
      url: "#",
    },
    {
      title: "The Future of Frontend Development",
      event: "ReactSummit 2025",
      date: "May 2025",
      image: "/placeholder.svg?height=200&width=300",
      url: "#",
    },
    {
      title: "Building AI-Powered Applications",
      event: "AI DevWorld 2025",
      date: "April 2025",
      image: "/placeholder.svg?height=200&width=300",
      url: "#",
    },
  ]

  const hackathons = [
    {
      title: "Sustainable Tech Solutions",
      description: "Ideas for using technology to address environmental challenges and promote sustainability.",
      tags: ["CleanTech", "Sustainability", "IoT"],
      url: "#",
    },
    {
      title: "Next-Gen Healthcare Apps",
      description: "Concepts for healthcare applications that leverage AI and wearable technology.",
      tags: ["HealthTech", "AI", "Wearables"],
      url: "#",
    },
    {
      title: "Decentralized Finance Innovations",
      description: "Ideas for DeFi applications that make financial services more accessible and secure.",
      tags: ["DeFi", "Blockchain", "FinTech"],
      url: "#",
    },
  ]

  return (
    <section id="thought-leadership" className="py-24 bg-muted/30">
      <div className="container px-4 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold mb-4">Thought Leadership</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Sharing insights, ideas, and expertise through various channels.
          </p>
        </motion.div>

        <Tabs defaultValue="newsletter" className="mb-12">
          <div className="flex justify-center mb-8">
            <TabsList>
              <TabsTrigger value="newsletter" className="flex items-center">
                <BookOpen className="h-4 w-4 mr-2" /> Newsletter
              </TabsTrigger>
              <TabsTrigger value="talks" className="flex items-center">
                <Mic className="h-4 w-4 mr-2" /> Talks
              </TabsTrigger>
              <TabsTrigger value="hackathons" className="flex items-center">
                <Lightbulb className="h-4 w-4 mr-2" /> Hackathon Ideas
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="newsletter">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {newsletters.map((newsletter, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <p className="text-sm text-muted-foreground mb-2">{newsletter.date}</p>
                      <h3 className="text-xl font-bold mb-3">{newsletter.title}</h3>
                      <p className="text-muted-foreground mb-4">{newsletter.excerpt}</p>
                      <Button asChild variant="ghost" size="sm">
                        <Link href={newsletter.url}>
                          Read Newsletter <ArrowUpRight className="ml-1 h-4 w-4" />
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
            <div className="text-center mt-8">
              <Button asChild variant="outline">
                <Link href="#">
                  Subscribe to Newsletter <ArrowUpRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="talks">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {talks.map((talk, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full overflow-hidden hover:shadow-md transition-shadow">
                    <div className="relative h-40 w-full">
                      <Image src={talk.image || "/placeholder.svg"} alt={talk.title} fill className="object-cover" />
                    </div>
                    <CardContent className="p-6">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium">{talk.event}</span>
                        <span className="text-sm text-muted-foreground">{talk.date}</span>
                      </div>
                      <h3 className="text-xl font-bold mb-4">{talk.title}</h3>
                      <Button asChild variant="ghost" size="sm">
                        <Link href={talk.url}>
                          Watch Talk <ArrowUpRight className="ml-1 h-4 w-4" />
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
            <div className="text-center mt-8">
              <Button asChild variant="outline">
                <Link href="#">
                  View All Talks <ArrowUpRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="hackathons">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {hackathons.map((hackathon, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="h-full hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <h3 className="text-xl font-bold mb-3">{hackathon.title}</h3>
                      <p className="text-muted-foreground mb-4">{hackathon.description}</p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {hackathon.tags.map((tag) => (
                          <span key={tag} className="px-2 py-1 bg-muted rounded-full text-xs font-medium">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <Button asChild variant="ghost" size="sm">
                        <Link href={hackathon.url}>
                          Explore Idea <ArrowUpRight className="ml-1 h-4 w-4" />
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
            <div className="text-center mt-8">
              <Button asChild variant="outline">
                <Link href="#">
                  View All Ideas <ArrowUpRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  )
}
