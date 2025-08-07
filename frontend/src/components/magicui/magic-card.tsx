"use client"

import { motion } from "framer-motion"
import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface GlowCardProps {
  children: ReactNode
  className?: string
  glowColor?: string
}

export function GlowCard({ 
  children, 
  className = "", 
  glowColor = "#ffffff" 
}: GlowCardProps) {
  return (
    <motion.div
      whileHover={{ 
        scale: 1.02,
        transition: { duration: 0.3 }
      }}
      className={cn(
        "relative overflow-hidden rounded-lg glass-border card-hover",
        className
      )}
    >
      <motion.div
        className="absolute inset-0 opacity-0 transition-opacity duration-500 hover:opacity-100"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${glowColor}06, transparent 70%)`
        }}
      />
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  )
}

interface MinimalCardProps {
  children: ReactNode
  className?: string
  variant?: "default" | "ghost" | "outline"
}

export function MinimalCard({ 
  children, 
  className = "",
  variant = "default"
}: MinimalCardProps) {
  const variants = {
    default: "glass-border",
    ghost: "bg-transparent border-transparent",
    outline: "border border-border bg-transparent"
  }

  return (
    <div className={cn(
      "rounded-lg backdrop-blur-sm transition-all duration-300 card-hover",
      variants[variant],
      className
    )}>
      {children}
    </div>
  )
}
