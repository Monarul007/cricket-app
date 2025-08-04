import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Glassmorphism utility classes
export const glassStyles = {
  // Base glass effect
  base: "backdrop-blur-md bg-white/10 border border-white/20",
  
  // Glass variants
  light: "backdrop-blur-sm bg-white/5 border border-white/10",
  medium: "backdrop-blur-md bg-white/10 border border-white/20",
  heavy: "backdrop-blur-lg bg-white/15 border border-white/30",
  
  // Dark mode variants
  dark: {
    light: "backdrop-blur-sm bg-black/5 border border-white/5",
    medium: "backdrop-blur-md bg-black/10 border border-white/10",
    heavy: "backdrop-blur-lg bg-black/15 border border-white/15",
  },
  
  // Interactive states
  hover: "hover:bg-white/20 hover:border-white/30 transition-all duration-300",
  active: "active:bg-white/25 active:scale-95 transition-all duration-150",
  
  // Shadows for depth
  shadow: {
    sm: "shadow-lg shadow-black/5",
    md: "shadow-xl shadow-black/10",
    lg: "shadow-2xl shadow-black/15",
  }
}

// Performance optimized glassmorphism for mobile
export const mobileGlassStyles = {
  base: "backdrop-blur-sm bg-white/8 border border-white/15",
  reduced: "bg-white/12 border border-white/20", // Fallback without backdrop-blur
}

// Utility function to get glassmorphism classes
export function getGlassClasses(
  variant: 'light' | 'medium' | 'heavy' = 'medium',
  isDark = false,
  withHover = false,
  shadowSize: 'sm' | 'md' | 'lg' = 'md'
) {
  const baseClass = isDark ? glassStyles.dark[variant] : glassStyles[variant]
  const hoverClass = withHover ? glassStyles.hover : ''
  const shadowClass = glassStyles.shadow[shadowSize]
  
  return cn(baseClass, hoverClass, shadowClass)
}

