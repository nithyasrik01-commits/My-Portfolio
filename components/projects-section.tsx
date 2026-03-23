"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useState } from "react"
import { ExternalLink, Github, Layout, BarChart2, Cloud, ShoppingBag } from "lucide-react"

const projects = [
  {
    title: "Personal Portfolio",
    description: "A modern, responsive portfolio website showcasing my work and skills with interactive 3D elements and smooth animations.",
    tags: ["React", "Tailwind CSS", "Three.js", "Framer Motion"],
    icon: Layout,
    color: "from-teal-500/20 to-cyan-500/20",
    github: "https://github.com/nithyasrik01-commits",
  },
  {
    title: "E-Commerce Landing Page",
    description: "A clean and conversion-focused landing page design for an e-commerce platform with modern UI patterns.",
    tags: ["HTML", "CSS", "JavaScript", "Figma"],
    icon: ShoppingBag,
    color: "from-emerald-500/20 to-teal-500/20",
    github: "https://github.com/nithyasrik01-commits",
  },
  {
    title: "Data Dashboard Mockup",
    description: "An interactive dashboard design for visualizing business metrics and KPIs with charts and data tables.",
    tags: ["UI/UX", "Figma", "Data Viz", "Charts"],
    icon: BarChart2,
    color: "from-cyan-500/20 to-blue-500/20",
    github: "https://github.com/nithyasrik01-commits",
  },
  {
    title: "Weather App Interface",
    description: "A beautiful weather application interface with real-time data display and location-based forecasts.",
    tags: ["HTML", "CSS", "JavaScript", "API"],
    icon: Cloud,
    color: "from-sky-500/20 to-indigo-500/20",
    github: "https://github.com/nithyasrik01-commits",
  },
]

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative"
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${project.color} rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
      
      <div className="relative bg-card/80 backdrop-blur-sm border border-border rounded-2xl p-6 h-full hover:border-primary/50 transition-all duration-300">
        <div className="flex items-start justify-between mb-4">
          <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${project.color} flex items-center justify-center`}>
            <project.icon className="w-7 h-7 text-primary" />
          </div>
          
          <div className="flex items-center gap-2">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
              aria-label="View on GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
              aria-label="View live demo"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>

        <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
          {project.title}
        </h3>
        
        <p className="text-muted-foreground text-sm leading-relaxed mb-4">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-xs font-medium bg-secondary text-secondary-foreground rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        <motion.div
          className="absolute bottom-0 left-0 right-0 h-1 bg-primary rounded-b-2xl origin-left"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        />
      </div>
    </motion.div>
  )
}

export default function ProjectsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="projects" className="py-24 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Featured Projects</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full mb-6" />
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A collection of my work showcasing frontend development and UI/UX design skills
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12"
        >
          <a
            href="https://github.com/nithyasrik01-commits"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 border border-border text-foreground font-medium rounded-lg hover:bg-secondary transition-colors"
          >
            <Github className="w-5 h-5" />
            View More on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  )
}
