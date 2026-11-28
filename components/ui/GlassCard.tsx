"use client"

import * as React from 'react'
import { cn } from '@/lib/utils'

interface GlassCardProps {
  children: React.ReactNode
  className?: string
  active?: boolean
  glowColor?: 'indigo' | 'purple' | 'emerald' | 'yellow' | 'default' | undefined
}

export function GlassCard({
  children,
  className,
  active = false,
  glowColor = 'default'
}: GlassCardProps) {

  const getEffect = () => {
    switch (glowColor) {
      case 'indigo': return "bg-gradient-to-br from-indigo-950/30 to-indigo-950/50"
      case 'purple': return "bg-gradient-to-br from-purple-950/30 to-purple-950/50"
      case 'emerald': return "bg-gradient-to-br from-emerald-950/30 to-emerald-950/50"
      case 'yellow': return "bg-gradient-to-br from-yellow-950/30 to-yellow-950/50"
      default: return "bg-white/5"
    }
  }

  const glowColorClass = () => {
    switch (glowColor) {
      case 'indigo': return "shadow-indigo-500/20 hover:shadow-indigo-500/30"
      case 'purple': return "shadow-purple-500/20 hover:shadow-purple-500/30"
      case 'emerald': return "shadow-emerald-500/20 hover:shadow-emerald-500/30"
      case 'yellow': return "shadow-yellow-500/20 hover:shadow-yellow-500/30"
      default: return "shadow-purple-500/20"
    }
  }

  const borderColor = () => {
    switch (glowColor) {
      case 'indigo': return "border-indigo-400/20 hover:border-indigo-400/30"
      case 'purple': return "border-purple-400/20 hover:border-purple-400/30"
      case 'emerald': return "border-emerald-400/20 hover:border-emerald-400/30"
      case 'yellow': return "border-yellow-400/20 hover:border-yellow-400/30"
      default: return "border-white/15 hover:border-white/25"
    }
  }

  return (
    <div className={cn(
      "relative group rounded-3xl backdrop-blur-xl transition-all duration-500 ease-in-out overflow-hidden",
      getEffect(),
      glowColorClass(),
      borderColor(),
      className
    )}>
      {/* Subtle gradient border */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent opacity-60 transition-all duration-700 animate-pulse" />

      {/* Reflection effect */}
      <div
        className={`absolute -inset-px transition-all duration-500 ${
          active ? "opacity-40" : "opacity-20"
        } group-hover:opacity-50 bg-gradient-to-br from-white/15 to-transparent`}
      />

      {/* Glow effect */}
      <div className={`absolute inset-0 opacity-20 transition-all duration-700 ${
        glowColor === 'indigo' ? 'bg-indigo-400' :
        glowColor === 'purple' ? 'bg-purple-400' :
        glowColor === 'emerald' ? 'bg-emerald-400' : 'bg-yellow-400'
      } blur-xl`} />

      <div className="relative z-10">
        {children}
      </div>
    </div>
  )
}
