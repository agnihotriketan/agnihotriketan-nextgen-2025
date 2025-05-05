import type { Metadata } from "next"
import Hero from "@/components/hero"
import About from "@/components/about"
import Projects from "@/components/projects"
import TechStack from "@/components/tech-stack"
import Blog from "@/components/blog"
import Consultation from "@/components/consultation"
import OpenSource from "@/components/open-source"
import ThoughtLeadership from "@/components/thought-leadership"
import ChatInterface from "@/components/chat-interface"

export const metadata: Metadata = {
  title: "Ketan | Senior Full-Stack Engineer & Technology Consultant",
  description:
    "Personal website of Ketan, a senior full-stack software engineer and technology consultant with 13+ years of experience.",
}

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <About />
      <Projects />
      <TechStack />
      <Blog />
      <Consultation />
      <OpenSource />
      <ThoughtLeadership />
      <ChatInterface />
    </main>
  )
}
