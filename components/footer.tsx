"use client"

import { Github, Linkedin, Mail } from "lucide-react"
import Logo from "./logo"

const socialLinks = [
  { icon: Github, href: "https://github.com/nithyasrik01-commits", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/nithyasri2005", label: "LinkedIn" },
  { icon: Mail, href: "mailto:nithyasrik01@gmail.com", label: "Email" },
]

export default function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-border bg-card/60 backdrop-blur-md">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col items-center gap-8">
          <Logo />
          
          <div className="flex items-center gap-6">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                aria-label={link.label}
              >
                <link.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
          
          <div className="h-px w-full max-w-md bg-gradient-to-r from-transparent via-border to-transparent" />
          
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Nithyasri. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
