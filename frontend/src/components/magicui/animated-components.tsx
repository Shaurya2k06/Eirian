"use client"

import { motion } from "framer-motion"
import { useState, useEffect } from "react"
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
        scale: 1.02,
        transition: { duration: 0.3 }
      }}
      className={`relative overflow-hidden rounded-lg glass-border card-hover ${className}`}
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
  duration = 6 
}: BorderBeamProps) {
  return (
    <div className={`relative overflow-hidden rounded-lg ${className}`}>
      <motion.div
        className="absolute inset-0"
        style={{
          background: `conic-gradient(from 0deg, transparent 330deg, #ffffff40 360deg, transparent)`,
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
      <div className="relative z-10 rounded-lg glass-border">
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
  dotSpacing = 40,
  dotColor = "#ffffff08",
  animated = true
}: DotGridProps) {
  return (
    <div 
      className={`fixed inset-0 z-0 ${animated ? 'animate-dots' : ''} ${className}`}
      style={{
        backgroundImage: `
          radial-gradient(circle, ${dotColor} ${dotSize}px, transparent ${dotSize}px),
          linear-gradient(90deg, #ffffff04 1px, transparent 1px),
          linear-gradient(180deg, #ffffff04 1px, transparent 1px)
        `,
        backgroundSize: `${dotSpacing}px ${dotSpacing}px, 20px 20px, 20px 20px`,
        opacity: 0.6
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

interface FloatingElementsProps {
  className?: string
  count?: number
}

export function FloatingElements({ className = "", count = 6 }: FloatingElementsProps) {
  return (
    <div className={`fixed inset-0 pointer-events-none z-0 ${className}`}>
      {Array.from({ length: count }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-white/20 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, Math.random() * 20 - 10, 0],
            scale: [0.5, 1, 0.5],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 4 + Math.random() * 2,
            repeat: Infinity,
            delay: i * 0.5,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  )
}

interface PulseRingProps {
  className?: string
  size?: number
  delay?: number
}

export function PulseRing({ className = "", size = 100, delay = 0 }: PulseRingProps) {
  return (
    <div className={`relative ${className}`} style={{ width: size, height: size }}>
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="absolute inset-0 border border-white/20 rounded-full"
          initial={{ scale: 0, opacity: 1 }}
          animate={{ scale: 2, opacity: 0 }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: delay + i * 1,
            ease: "easeOut",
          }}
        />
      ))}
    </div>
  )
}

interface MagneticButtonProps {
  children: ReactNode
  className?: string
  strength?: number
}

export function MagneticButton({ 
  children, 
  className = "", 
  strength = 20 
}: MagneticButtonProps) {
  const [position, setPosition] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    const deltaX = (e.clientX - centerX) / rect.width
    const deltaY = (e.clientY - centerY) / rect.height
    
    setPosition({
      x: deltaX * strength,
      y: deltaY * strength,
    })
  }

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 })
  }

  return (
    <motion.div
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={position}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {children}
    </motion.div>
  )
}

interface OrbitingElementsProps {
  className?: string
  radius?: number
  duration?: number
  children?: ReactNode
}

export function OrbitingElements({ 
  className = "", 
  radius = 100, 
  duration = 10,
  children 
}: OrbitingElementsProps) {
  return (
    <div className={`relative ${className}`}>
      {children}
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-white/30 rounded-full"
          style={{
            width: 8,
            height: 8,
            left: `calc(50% + ${radius}px)`,
            top: `50%`,
            marginLeft: -4,
            marginTop: -4,
          }}
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: duration + i * 2,
            repeat: Infinity,
            ease: "linear",
            delay: i * 2,
          }}
        />
      ))}
    </div>
  )
}

interface SparkleEffectProps {
  className?: string
  count?: number
}

export function SparkleEffect({ className = "", count = 8 }: SparkleEffectProps) {
  return (
    <div className={`absolute inset-0 pointer-events-none ${className}`}>
      {Array.from({ length: count }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-white rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            scale: [0, 1, 0],
            opacity: [0, 1, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 2 + Math.random() * 2,
            repeat: Infinity,
            delay: i * 0.3,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  )
}

interface WaveEffectProps {
  className?: string
}

export function WaveEffect({ className = "" }: WaveEffectProps) {
  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="absolute inset-0 border border-white/10 rounded-full"
          initial={{ scale: 0, opacity: 1 }}
          animate={{ scale: 3, opacity: 0 }}
          transition={{
            duration: 4,
            repeat: Infinity,
            delay: i * 1.5,
            ease: "easeOut",
          }}
        />
      ))}
    </div>
  )
}

interface TypewriterProps {
  text: string
  delay?: number
  speed?: number
  className?: string
}

export function Typewriter({ 
  text, 
  delay = 0, 
  speed = 50, 
  className = "" 
}: TypewriterProps) {
  const [displayText, setDisplayText] = useState("")

  useEffect(() => {
    const timer = setTimeout(() => {
      let currentIndex = 0
      const interval = setInterval(() => {
        if (currentIndex <= text.length) {
          setDisplayText(text.slice(0, currentIndex))
          currentIndex++
        } else {
          clearInterval(interval)
        }
      }, speed)
      return () => clearInterval(interval)
    }, delay * 1000)

    return () => clearTimeout(timer)
  }, [text, delay, speed])

  return <span className={className}>{displayText}</span>
}

interface GradientBorderProps {
  children: ReactNode
  className?: string
  animate?: boolean
}

export function GradientBorder({ 
  children, 
  className = "",
  animate = true 
}: GradientBorderProps) {
  return (
    <div className={`relative ${className}`}>
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-blue-500/50 via-purple-500/50 to-cyan-500/50 rounded-lg blur-sm"
        animate={animate ? {
          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
        } : {}}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{
          backgroundSize: "200% 200%",
        }}
      />
      <div className="relative bg-black rounded-lg">
        {children}
      </div>
    </div>
  )
}
