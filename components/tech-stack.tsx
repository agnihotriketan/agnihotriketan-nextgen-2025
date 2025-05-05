"use client"

import { motion } from "framer-motion"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

export default function TechStack() {
  const technologies = [
    {
      category: "Frontend",
      techs: [
        { name: "React", icon: "devicon-react-original" },
        { name: "Next.js", icon: "devicon-nextjs-original" },
        { name: "Vue.js", icon: "devicon-vuejs-plain" },
        { name: "Angular", icon: "devicon-angularjs-plain" },
        { name: "TypeScript", icon: "devicon-typescript-plain" },
        { name: "Tailwind CSS", icon: "devicon-tailwindcss-plain" },
      ],
    },
    {
      category: "Backend",
      techs: [
        { name: "Node.js", icon: "devicon-nodejs-plain" },
        { name: "Express", icon: "devicon-express-original" },
        { name: "NestJS", icon: "devicon-nestjs-plain" },
        { name: "Python", icon: "devicon-python-plain" },
        { name: "Django", icon: "devicon-django-plain" },
        { name: "Ruby on Rails", icon: "devicon-rails-plain" },
      ],
    },
    {
      category: "Database",
      techs: [
        { name: "MongoDB", icon: "devicon-mongodb-plain" },
        { name: "PostgreSQL", icon: "devicon-postgresql-plain" },
        { name: "MySQL", icon: "devicon-mysql-plain" },
        { name: "Redis", icon: "devicon-redis-plain" },
        { name: "Firebase", icon: "devicon-firebase-plain" },
      ],
    },
    {
      category: "DevOps",
      techs: [
        { name: "Docker", icon: "devicon-docker-plain" },
        { name: "Kubernetes", icon: "devicon-kubernetes-plain" },
        { name: "AWS", icon: "devicon-amazonwebservices-original" },
        { name: "GitHub Actions", icon: "devicon-github-original" },
        { name: "Terraform", icon: "devicon-terraform-plain" },
      ],
    },
  ]

  return (
    <section className="py-24 bg-muted/30">
      <div className="container px-4 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold mb-4">My Tech Stack</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            The technologies, frameworks, and tools I work with to build scalable, robust applications.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {technologies.map((category, categoryIndex) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
              viewport={{ once: true }}
              className="bg-card rounded-lg p-6 shadow-sm"
            >
              <h3 className="text-xl font-semibold mb-6 text-center">{category.category}</h3>
              <div className="grid grid-cols-3 gap-6">
                <TooltipProvider>
                  {category.techs.map((tech, techIndex) => (
                    <Tooltip key={tech.name}>
                      <TooltipTrigger asChild>
                        <motion.div
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{
                            duration: 0.3,
                            delay: categoryIndex * 0.1 + techIndex * 0.05,
                          }}
                          viewport={{ once: true }}
                          className="flex flex-col items-center justify-center"
                        >
                          <div className="w-12 h-12 flex items-center justify-center text-3xl mb-2">
                            <i className={tech.icon}></i>
                          </div>
                        </motion.div>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>{tech.name}</p>
                      </TooltipContent>
                    </Tooltip>
                  ))}
                </TooltipProvider>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
