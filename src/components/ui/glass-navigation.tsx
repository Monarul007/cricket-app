'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Home, Trophy, Users, BarChart3, Newspaper } from 'lucide-react'
import { cn, getGlassClasses } from '@/lib/utils'
import { GlassButton } from './glass-button'
import { FocusTrap, ScreenReaderOnly, useReducedMotion } from './accessibility-helpers'

interface NavigationItem {
  label: string
  href: string
  icon: React.ReactNode
}

const navigationItems: NavigationItem[] = [
  { label: 'Home', href: '/', icon: <Home size={20} /> },
  { label: 'Live Scores', href: '/scores', icon: <Trophy size={20} /> },
  { label: 'Teams', href: '/teams', icon: <Users size={20} /> },
  { label: 'Rankings', href: '/rankings', icon: <BarChart3 size={20} /> },
  { label: 'News', href: '/news', icon: <Newspaper size={20} /> },
]

export function GlassNavigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const prefersReducedMotion = useReducedMotion()
  
  const navClasses = cn(
    getGlassClasses('medium', false, false, 'lg'),
    'fixed top-0 left-0 right-0 z-50 px-4 py-3'
  )

  const animationProps = prefersReducedMotion 
    ? {} 
    : {
        initial: { opacity: 0, x: -20 },
        animate: { opacity: 1, x: 0 },
        transition: { duration: 0.5 }
      }

  return (
    <>
      <nav className={navClasses} role="navigation" aria-label="Main navigation">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <motion.div
            className="flex items-center space-x-2"
            {...animationProps}
          >
            <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg flex items-center justify-center">
              <Trophy className="w-5 h-5 text-white" aria-hidden="true" />
            </div>
            <span className="text-xl font-bold text-white">
              CricketApp
              <ScreenReaderOnly> - Cricket scores and news</ScreenReaderOnly>
            </span>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1" role="menubar">
            {navigationItems.map((item, index) => (
              <motion.a
                key={item.href}
                href={item.href}
                role="menuitem"
                className={cn(
                  'flex items-center space-x-2 px-4 py-2 rounded-lg text-white/80 hover:text-white transition-all duration-300',
                  'hover:bg-white/10 hover:backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-transparent',
                  'min-h-[44px] min-w-[44px]' // Touch-friendly size
                )}
                {...(prefersReducedMotion ? {} : {
                  initial: { opacity: 0, y: -10 },
                  animate: { opacity: 1, y: 0 },
                  transition: { duration: 0.5, delay: index * 0.1 },
                  whileHover: { scale: 1.05 },
                  whileTap: { scale: 0.95 }
                })}
              >
                <span aria-hidden="true">{item.icon}</span>
                <span className="text-sm font-medium">{item.label}</span>
              </motion.a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <GlassButton
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? 'Close mobile menu' : 'Open mobile menu'}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
              aria-haspopup="true"
            >
              {isMobileMenuOpen ? (
                <X size={20} aria-hidden="true" />
              ) : (
                <Menu size={20} aria-hidden="true" />
              )}
            </GlassButton>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <FocusTrap isActive={isMobileMenuOpen}>
              <motion.div
                id="mobile-menu"
                className={cn(
                  getGlassClasses('heavy', false, false, 'lg'),
                  'fixed top-16 left-4 right-4 z-40 rounded-xl p-4 md:hidden'
                )}
                role="menu"
                aria-label="Mobile navigation menu"
                {...(prefersReducedMotion ? {} : {
                  initial: { opacity: 0, y: -20, scale: 0.95 },
                  animate: { opacity: 1, y: 0, scale: 1 },
                  exit: { opacity: 0, y: -20, scale: 0.95 },
                  transition: { duration: 0.2 }
                })}
              >
                <div className="space-y-2">
                  {navigationItems.map((item, index) => (
                    <motion.a
                      key={item.href}
                      href={item.href}
                      role="menuitem"
                      className={cn(
                        'flex items-center space-x-3 px-4 py-3 rounded-lg text-white/80 hover:text-white transition-all duration-300',
                        'hover:bg-white/10 min-h-[44px] focus:outline-none focus:ring-2 focus:ring-white/50 focus:ring-offset-2 focus:ring-offset-transparent'
                      )}
                      {...(prefersReducedMotion ? {} : {
                        initial: { opacity: 0, x: -20 },
                        animate: { opacity: 1, x: 0 },
                        transition: { duration: 0.3, delay: index * 0.05 }
                      })}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      <span aria-hidden="true">{item.icon}</span>
                      <span className="font-medium">{item.label}</span>
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            </FocusTrap>

            {/* Backdrop for mobile menu */}
            <motion.div
              className="fixed inset-0 bg-black/20 backdrop-blur-sm z-30 md:hidden"
              {...(prefersReducedMotion ? {} : {
                initial: { opacity: 0 },
                animate: { opacity: 1 },
                exit: { opacity: 0 }
              })}
              onClick={() => setIsMobileMenuOpen(false)}
              aria-hidden="true"
            />
          </>
        )}
      </AnimatePresence>
    </>
  )
}

