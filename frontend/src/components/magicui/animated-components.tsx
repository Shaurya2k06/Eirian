"use client"

import { motion } from "framer-motion"
import type { ReactNode } from "react"

interface AnimatedCardProps {
  children: ReactNode
  className?: string
  delay?: number
}

export function AnimatedCard({ children, className = "", delay = 0 }: AnimatedCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.8, 
        delay,
        ease: [0.4, 0, 0.2, 1]
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

interface FadeInProps {
  children: ReactNode
  direction?: "up" | "down" | "left" | "right"
  delay?: number
  className?: string
}

export function FadeIn({ 
  children, 
  direction = "up", 
  delay = 0, 
  className = "" 
}: FadeInProps) {
  const directions = {
    up: { y: 40, x: 0 },
    down: { y: -40, x: 0 },
    left: { y: 0, x: 40 },
    right: { y: 0, x: -40 },
  }

  return (
    <motion.div
      initial={{ 
        opacity: 0, 
        ...directions[direction] 
      }}
      animate={{ 
        opacity: 1, 
        x: 0, 
        y: 0 
      }}
      transition={{ 
        duration: 0.8, 
        delay,
        ease: [0.4, 0, 0.2, 1]
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

interface SlideInProps {
  children: ReactNode
  direction?: "left" | "right"
  delay?: number
  className?: string
}

export function SlideIn({ 
  children, 
  direction = "left", 
  delay = 0, 
  className = "" 
}: SlideInProps) {
  return (
    <motion.div
      initial={{ 
        opacity: 0, 
        x: direction === "left" ? -100 : 100 
      }}
      animate={{ 
        opacity: 1, 
        x: 0 
      }}
      transition={{ 
        duration: 1.0, 
        delay,
        ease: [0.4, 0, 0.2, 1]
      }}
      className={className}
    >
      {children}
    </motion.div>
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
  glowColor = "#ffffff" 
}: GlowCardProps) {
  return (
    <motion.div
      whileHover={{ 
        scale: 1.01,
        transition: { duration: 0.3 }
      }}
      className={`relative overflow-hidden border border-white/10 bg-black/95 backdrop-blur-sm ${className}`}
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
      {children}
    </motion.div>
  )
}

interface BorderBeamProps {
  children: ReactNode
  className?: string
  size?: number
  duration?: number
}

export function BorderBeam({ 
  children, 
  className = "", 
  size = 300,
  duration = 4 
}: BorderBeamProps) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <motion.div
        className="absolute inset-0"
        style={{
          background: `conic-gradient(from 0deg, transparent 340deg, white 360deg, transparent)`,
          mask: `radial-gradient(${size}px circle at center, transparent 98%, black 100%)`,
          WebkitMask: `radial-gradient(${size}px circle at center, transparent 98%, black 100%)`,
        }}
        animate={{
          rotate: 360,
        }}
        transition={{
          duration,
          repeat: Infinity,
          ease: "linear",
        }}
      />
      <div className="relative z-10 border border-white/10 bg-black/95 backdrop-blur-sm">
        {children}
      </div>
    </div>
  )
}

interface DotGridProps {
  className?: string
  dotSize?: number
  dotSpacing?: number
  dotColor?: string
  animated?: boolean
}

export function DotGrid({ 
  className = "",
  dotSize = 1,
  dotSpacing = 20,
  dotColor = "#ffffff08",
  animated = true
}: DotGridProps) {
  return (
    <div 
      className={`fixed inset-0 z-0 ${animated ? 'animate-dots' : ''} ${className}`}
      style={{
        backgroundImage: `radial-gradient(circle, ${dotColor} ${dotSize}px, transparent ${dotSize}px)`,
        backgroundSize: `${dotSpacing}px ${dotSpacing}px`,
        opacity: 0.3
      }}
    />
  )
}

interface ShimmerProps {
  children: ReactNode
  className?: string
}

export function Shimmer({ children, className = "" }: ShimmerProps) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent"
        style={{ transform: "skewX(-12deg)" }}
        initial={{ x: "-150%" }}
        animate={{ x: "250%" }}
        transition={{
          duration: 2.5,
          repeat: Infinity,
          ease: "easeInOut",
          repeatDelay: 2,
        }}
      />
      {children}
    </div>
  )
}
