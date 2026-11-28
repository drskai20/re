import * as React from 'react'
import { cn } from '@/lib/utils'

interface GlassCardProps {
  children: React.ReactNode
  className?: string
  active?: boolean
}

export const GlassCard = ({ children, className, active = false }: GlassCardProps) => {
  return (
    <div
      className={cn(
        "relative group overflow-hidden rounded-3xl p-6 transition-all duration-300 ease-in-out",
        "bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl",
        "hover:bg-white/15 hover:border-white/30 hover:shadow-purple-500/10",
        "active:scale-[0.99]",
        active && "border-accent-neon/50 bg-white/15",
        className
      )}
    >
      {/* Reflection Effect */}
      <div className="absolute -inset-px bg-gradient-to-br from-white/20 to-transparent opacity-20 group-hover:opacity-40 transition-opacity" />

      <div className="relative z-10">
        {children}
      </div>
    </div>
  )
}
