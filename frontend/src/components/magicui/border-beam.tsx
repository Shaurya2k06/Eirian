"use client"

import { motion } from "framer-motion"
import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface BorderBeamProps {
  className?: string
  size?: number
  duration?: number
  borderWidth?: number
  colorFrom?: string
  colorTo?: string
  delay?: number
}

export function BorderBeam({
  className,
  size = 200,
  duration = 15,
  borderWidth = 1.5,
  colorFrom = "#ffaa40",
  colorTo = "#9c40ff",
  delay = 0,
}: BorderBeamProps) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 rounded-[inherit] [border:calc(var(--border-width)*1px)_solid_transparent]",
        className,
      )}
      style={
        {
          "--border-width": borderWidth,
          "--size": size,
          "--duration": duration,
          "--color-from": colorFrom,
          "--color-to": colorTo,
          "--delay": `-${delay}s`,
        } as React.CSSProperties
      }
    >
      <motion.div
        className="absolute aspect-square w-[calc(var(--size)*1px)] rounded-full [background:conic-gradient(from_0deg,var(--color-from),var(--color-to),transparent)]"
        style={{
          animation: `borderBeam calc(var(--duration)*1s) linear infinite var(--delay)`,
        }}
        animate={{
          rotate: 360,
        }}
        transition={{
          duration: duration,
          repeat: Infinity,
          ease: "linear",
          delay: delay,
        }}
      />
    </div>
  )
}

interface ShimmerProps {
  children: ReactNode
  className?: string
  shimmerColor?: string
}

export function Shimmer({ 
  children, 
  className = "",
  shimmerColor = "rgba(255,255,255,0.3)"
}: ShimmerProps) {
  return (
    <div className={cn("relative overflow-hidden", className)}>
      {children}
      <motion.div
        className="absolute inset-0 -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent"
        initial={{ x: "-100%" }}
        animate={{ x: "200%" }}
        transition={{
          duration: 2,
          repeat: Infinity,
          repeatDelay: 3,
          ease: "easeInOut",
        }}
        style={{
          background: `linear-gradient(90deg, transparent, ${shimmerColor}, transparent)`,
        }}
      />
    </div>
  )
}

interface PulseDotProps {
  className?: string
  size?: "sm" | "md" | "lg"
  color?: string
}

export function PulseDot({ 
  className = "", 
  size = "md",
  color = "blue"
}: PulseDotProps) {
  const sizes = {
    sm: "h-2 w-2",
    md: "h-3 w-3", 
    lg: "h-4 w-4"
  }

  return (
    <div className={cn("relative", className)}>
      <motion.div
        className={cn(
          "rounded-full",
          sizes[size],
          `bg-${color}-500`
        )}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [1, 0.7, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className={cn(
          "absolute inset-0 rounded-full",
          `bg-${color}-500/30`
        )}
        animate={{
          scale: [1, 2, 1],
          opacity: [0.5, 0, 0.5],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  )
}
