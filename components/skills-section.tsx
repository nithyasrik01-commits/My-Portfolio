"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

const skillCategories = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML5", level: 85 },
      { name: "CSS3", level: 80 },
      { name: "JavaScript", level: 75 },
      { name: "React", level: 70 },
      { name: "Tailwind CSS", level: 80 },
    ],
  },
  {
    title: "Data & Analytics",
    skills: [
      { name: "Python", level: 70 },
      { name: "SQL", level: 65 },
      { name: "Excel", level: 80 },
      { name: "Data Visualization", level: 75 },
      { name: "Statistics", level: 65 },
    ],
  },
  {
    title: "Design Tools",
    skills: [
      { name: "Figma", level: 75 },
      { name: "UI Design", level: 70 },
      { name: "UX Research", level: 65 },
      { name: "Prototyping", level: 70 },
      { name: "Wireframing", level: 75 },
    ],
  },
  {
    title: "Other Skills",
    skills: [
      { name: "Git & GitHub", level: 70 },
      { name: "Problem Solving", level: 80 },
      { name: "Communication", level: 85 },
      { name: "Team Collaboration", level: 80 },
      { name: "Quick Learner", level: 90 },
    ],
  },
]

function SkillBar({ skill, index, isInView }: { skill: { name: string; level: number }; index: number; isInView: boolean }) {
  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-foreground">{skill.name}</span>
        <span className="text-xs text-muted-foreground">{skill.level}%</span>
      </div>
      <div className="h-2 bg-secondary rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
          initial={{ width: 0 }}
          animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
          transition={{ duration: 1, delay: 0.3 + index * 0.1, ease: "easeOut" }}
        />
      </div>
    </div>
  )
}

export default function SkillsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="skills" className="py-24 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Skills & Expertise</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full mb-6" />
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Technical skills I&apos;ve developed through coursework, projects, and self-learning
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: categoryIndex * 0.15 }}
              className="bg-card/80 backdrop-blur-sm border border-border rounded-xl p-6"
            >
              <h3 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary" />
                {category.title}
              </h3>
              {category.skills.map((skill, skillIndex) => (
                <SkillBar
                  key={skill.name}
                  skill={skill}
                  index={skillIndex + categoryIndex * 5}
                  isInView={isInView}
                />
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
