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
        scale: 1.01,
        transition: { duration: 0.3 }
      }}
      className={cn(
        "relative overflow-hidden border border-white/10 bg-black/95 backdrop-blur-sm",
        className
      )}
      style={{
        boxShadow: `0 0 0 1px ${glowColor}10, 0 0 20px ${glowColor}05`
      }}
    >
      <motion.div
        className="absolute inset-0 opacity-0 transition-opacity duration-500 hover:opacity-100"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${glowColor}08, transparent 70%)`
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
    default: "bg-black/95 border-white/10",
    ghost: "bg-transparent border-transparent",
    outline: "bg-transparent border-white/20"
  }

  return (
    <div className={cn(
      "border backdrop-blur-sm transition-all duration-300",
      variants[variant],
      className
    )}>
      {children}
    </div>
  )
}
