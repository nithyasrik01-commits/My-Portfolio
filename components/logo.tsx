"use client"

import { motion } from "framer-motion"

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <motion.div 
      className={`flex items-center gap-2 ${className}`}
      whileHover={{ scale: 1.05 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <div className="relative">
        <svg
          width="40"
          height="40"
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-lg"
        >
          {/* Outer hexagon with gradient */}
          <defs>
            <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#5eead4" />
              <stop offset="50%" stopColor="#14b8a6" />
              <stop offset="100%" stopColor="#0d9488" />
            </linearGradient>
            <linearGradient id="innerGradient" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#2dd4bf" />
              <stop offset="100%" stopColor="#0f766e" />
            </linearGradient>
          </defs>
          
          {/* Hexagon background */}
          <path
            d="M20 2L36 11V29L20 38L4 29V11L20 2Z"
            fill="url(#logoGradient)"
            stroke="url(#innerGradient)"
            strokeWidth="1.5"
          />
          
          {/* Letter N stylized */}
          <path
            d="M13 28V12L20 22L27 12V28"
            stroke="#0c1222"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          
          {/* Decorative dots */}
          <circle cx="13" cy="12" r="2" fill="#0c1222" />
          <circle cx="27" cy="28" r="2" fill="#0c1222" />
        </svg>
        
        {/* Glow effect */}
        <div className="absolute inset-0 blur-lg bg-primary/30 -z-10 rounded-full" />
      </div>
      
      <span className="text-xl font-bold">
        <span className="text-primary">N</span>
        <span className="text-foreground">ithyasri</span>
      </span>
    </motion.div>
  )
}
