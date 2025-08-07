"use client"

import { motion } from "framer-motion"
import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface GradientBoxProps {
  children: ReactNode
  className?: string
  gradientColors?: string[]
}

export function GradientBox({ 
  children, 
  className = "", 
  gradientColors = ["from-black/10", "to-black/20"] 
}: GradientBoxProps) {
  return (
    <div className={cn(
      "relative overflow-hidden rounded-lg border border-white/10",
      className
    )}>
      <div className={cn(
        "absolute inset-0 bg-gradient-to-br opacity-50",
        gradientColors.join(" ")
      )} />
      <div className="relative z-10">
        {children}
      </div>
    </div>
  )
}

interface GlowCardProps {
  children: ReactNode
  className?: string
  glowColor?: string
}

export function GlowCard({ 
  children, 
  className = "", 
  glowColor = "blue" 
}: GlowCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
      className={cn(
        "relative overflow-hidden rounded-lg border bg-background/50 backdrop-blur-sm",
        `hover:shadow-lg hover:shadow-${glowColor}-500/25`,
        className
      )}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
      {children}
    </motion.div>
  )
}

interface FloatingElementProps {
  children: ReactNode
  className?: string
  delay?: number
  amplitude?: number
}

export function FloatingElement({ 
  children, 
  className = "", 
  delay = 0,
  amplitude = 10
}: FloatingElementProps) {
  return (
    <motion.div
      animate={{
        y: [-amplitude, amplitude, -amplitude],
      }}
      transition={{
        duration: 4,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

interface BlurFadeProps {
  children: ReactNode
  delay?: number
  inView?: boolean
  className?: string
}

export function BlurFade({ 
  children, 
  delay = 0, 
  inView = true, 
  className = "" 
}: BlurFadeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, filter: "blur(4px)" }}
      animate={inView ? { opacity: 1, filter: "blur(0px)" } : {}}
      transition={{ duration: 0.8, delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
