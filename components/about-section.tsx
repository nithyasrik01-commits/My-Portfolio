"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Code2, BarChart3, Palette, Sparkles } from "lucide-react"

const interests = [
  {
    icon: Code2,
    title: "Frontend Development",
    description: "Building responsive and interactive user interfaces with modern technologies.",
  },
  {
    icon: BarChart3,
    title: "Data Analytics",
    description: "Transforming raw data into actionable insights and visualizations.",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Creating intuitive and aesthetically pleasing user experiences.",
  },
  {
    icon: Sparkles,
    title: "Creative Tech",
    description: "Exploring 3D graphics and interactive web experiences.",
  },
]

export default function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" className="py-24 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">About Me</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-muted-foreground leading-relaxed mb-6">
              I&apos;m a passionate pre-final year student pursuing Information Technology at 
              NPS Bala College of Engineering and Technology, Chennai. My journey in tech 
              began with a curiosity about how beautiful websites are built, which led me 
              to explore frontend development.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Beyond coding, I&apos;m deeply fascinated by data analytics—the art of finding 
              stories hidden within numbers. I believe in combining aesthetics with functionality 
              to create digital experiences that are not just usable, but memorable.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Currently, I&apos;m focused on enhancing my skills in UI/UX design and exploring 
              the intersection of data visualization and interactive web design. I love learning 
              new technologies and bringing creative ideas to life.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-2 gap-4"
          >
            {interests.map((interest, index) => (
              <motion.div
                key={interest.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                className="p-6 rounded-xl bg-card/80 backdrop-blur-sm border border-border hover:border-primary/50 transition-colors group"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <interest.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{interest.title}</h3>
                <p className="text-sm text-muted-foreground">{interest.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
