'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { cn, getGlassClasses } from '@/lib/utils'

interface GlassCardProps {
  children: React.ReactNode
  className?: string
  withHover?: boolean
  intensity?: 'light' | 'medium' | 'heavy'
  withBorder?: boolean
  withShadow?: boolean
  borderRadius?: 'sm' | 'md' | 'lg' | 'xl'
  withAnimation?: boolean
  shadowSize?: 'sm' | 'md' | 'lg'
  onClick?: () => void
  role?: string
}

export function GlassCard({
  children,
  className,
  intensity = 'medium',
  withHover = false,
  withAnimation = true,
  shadowSize = 'md',
  onClick,
  role
}: GlassCardProps) {
  const glassClasses = getGlassClasses(intensity, false, withHover, shadowSize)
  
  const cardClasses = cn(
    glassClasses,
    'rounded-xl p-6 relative overflow-hidden',
    onClick && 'cursor-pointer',
    className
  )

  const cardProps = {
    className: cardClasses,
    onClick,
    ...(role && { role })
  }

  if (withAnimation) {
    return (
      <motion.div
        {...cardProps}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        whileHover={withHover ? { scale: 1.02, y: -2 } : undefined}
        whileTap={onClick ? { scale: 0.98 } : undefined}
      >
        {/* Subtle gradient overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
        <div className="relative z-10">
          {children}
        </div>
      </motion.div>
    )
  }

  return (
    <div {...cardProps}>
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
      <div className="relative z-10">
        {children}
      </div>
    </div>
  )
}

