'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { cn, getGlassClasses } from '@/lib/utils'
import { cva, type VariantProps } from 'class-variance-authority'

const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-lg font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'text-white',
        primary: 'text-white bg-gradient-to-r from-blue-500/20 to-purple-500/20',
        secondary: 'text-gray-200',
        ghost: 'text-white hover:bg-white/10',
      },
      size: {
        default: 'h-10 px-4 py-2 text-sm',
        sm: 'h-8 px-3 text-xs',
        lg: 'h-12 px-8 text-base',
        icon: 'h-10 w-10',
      },
      glass: {
        light: '',
        medium: '',
        heavy: '',
      }
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
      glass: 'medium',
    },
  }
)

interface GlassButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  withAnimation?: boolean
}

export function GlassButton({
  className,
  variant,
  size,
  glass = 'medium',
  withAnimation = true,
  children,
  ...props
}: GlassButtonProps) {
  const glassClasses = getGlassClasses(glass || 'medium', false, true, 'sm')
  
  const buttonClasses = cn(
    buttonVariants({ variant, size }),
    glassClasses,
    'min-h-[44px] min-w-[44px]', // Touch-friendly minimum size
    className
  )

  if (withAnimation) {
    // Extract conflicting props that shouldn't be passed to motion.button
    const { 
      onAnimationStart, 
      onAnimationEnd, 
      onDragStart, 
      onDragEnd, 
      onDrag,
      ...safeProps 
    } = props
    
    return (
      <motion.button
        className={buttonClasses}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
        {...safeProps}
      >
        {children}
      </motion.button>
    )
  }

  return (
    <button className={buttonClasses} {...props}>
      {children}
    </button>
  )
}

