'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Trophy, TrendingUp, Users, Calendar } from 'lucide-react'
import { GlassNavigation } from '@/components/ui/glass-navigation'
import { GlassCard } from '@/components/ui/glass-card'
import { GlassButton } from '@/components/ui/glass-button'
import { LiveScoreWidget, sampleMatches } from '@/components/ui/live-score-widget'
import { NewsCard, sampleNews } from '@/components/ui/news-card'
import { SkipToMainContent, useReducedMotion } from '@/components/ui/accessibility-helpers'

const stats = [
  { label: 'Live Matches', value: '12', icon: Trophy, color: 'from-green-400 to-green-600' },
  { label: 'Teams Ranked', value: '104', icon: TrendingUp, color: 'from-blue-400 to-blue-600' },
  { label: 'Active Players', value: '2.5K', icon: Users, color: 'from-purple-400 to-purple-600' },
  { label: 'Upcoming Matches', value: '48', icon: Calendar, color: 'from-orange-400 to-orange-600' },
]

export default function HomePage() {
  const prefersReducedMotion = useReducedMotion()

  const getAnimationProps = (delay = 0) => {
    if (prefersReducedMotion) return {}
    return {
      initial: { opacity: 0, y: 30 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.8, delay }
    }
  }

  return (
    <div className="min-h-screen">
      <SkipToMainContent />
      <GlassNavigation />
      
      {/* Hero Section */}
      <main id="main-content">
        <section className="pt-24 pb-16 px-4" aria-labelledby="hero-heading">
          <div className="max-w-7xl mx-auto">
            <motion.div
              className="text-center mb-16"
              {...getAnimationProps()}
            >
              <h1 id="hero-heading" className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
                Cricket
                <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                  {' '}Universe
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-white/80 mb-8 max-w-3xl mx-auto">
                Experience cricket like never before with live scores, real-time updates, 
                and comprehensive coverage in a stunning glassmorphism interface.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <GlassButton 
                  size="lg" 
                  variant="primary" 
                  className="text-lg px-8"
                  aria-describedby="live-scores-description"
                >
                  <Trophy className="mr-2" size={20} aria-hidden="true" />
                  View Live Scores
                </GlassButton>
                <div id="live-scores-description" className="sr-only">
                  Navigate to live cricket scores page to see real-time match updates
                </div>
                <GlassButton 
                  size="lg" 
                  variant="secondary" 
                  className="text-lg px-8"
                  aria-describedby="rankings-description"
                >
                  Explore Rankings
                </GlassButton>
                <div id="rankings-description" className="sr-only">
                  Navigate to ICC team rankings page to see current team standings
                </div>
              </div>
            </motion.div>

            {/* Stats Grid */}
            <motion.div
              className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16"
              {...getAnimationProps(0.2)}
              role="region"
              aria-labelledby="stats-heading"
            >
              <h2 id="stats-heading" className="sr-only">Cricket Statistics Overview</h2>
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  {...(prefersReducedMotion ? {} : {
                    initial: { opacity: 0, scale: 0.9 },
                    animate: { opacity: 1, scale: 1 },
                    transition: { duration: 0.5, delay: 0.1 * index }
                  })}
                >
                  <GlassCard className="text-center p-6" withHover={true} role="article">
                    <div className={`w-12 h-12 mx-auto mb-3 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center`}>
                      <stat.icon className="w-6 h-6 text-white" aria-hidden="true" />
                    </div>
                    <div className="text-2xl md:text-3xl font-bold text-white mb-1" aria-label={`${stat.value} ${stat.label}`}>
                      {stat.value}
                    </div>
                    <div className="text-sm text-white/70">
                      {stat.label}
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Live Scores Section */}
        <section className="py-16 px-4" aria-labelledby="live-scores-heading">
          <div className="max-w-7xl mx-auto">
            <motion.div
              className="text-center mb-12"
              {...getAnimationProps(0.3)}
            >
              <h2 id="live-scores-heading" className="text-3xl md:text-4xl font-bold text-white mb-4">
                Live Cricket Scores
              </h2>
              <p className="text-lg text-white/70 max-w-2xl mx-auto">
                Stay updated with real-time scores and match progress from around the world
              </p>
            </motion.div>

            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8"
              {...getAnimationProps(0.4)}
              role="region"
              aria-label="Live cricket matches"
            >
              {sampleMatches.map((match, index) => (
                <motion.div
                  key={match.id}
                  {...(prefersReducedMotion ? {} : {
                    initial: { opacity: 0, y: 20 },
                    animate: { opacity: 1, y: 0 },
                    transition: { duration: 0.5, delay: 0.1 * index }
                  })}
                >
                  <LiveScoreWidget match={match} />
                </motion.div>
              ))}
            </motion.div>

            <div className="text-center">
              <GlassButton variant="secondary" size="lg">
                View All Matches
              </GlassButton>
            </div>
          </div>
        </section>

        {/* Featured News Section */}
        <section className="py-16 px-4" aria-labelledby="news-heading">
          <div className="max-w-7xl mx-auto">
            <motion.div
              className="text-center mb-12"
              {...getAnimationProps(0.5)}
            >
              <h2 id="news-heading" className="text-3xl md:text-4xl font-bold text-white mb-4">
                Latest Cricket News
              </h2>
              <p className="text-lg text-white/70 max-w-2xl mx-auto">
                Get the latest updates, match reports, and insights from the cricket world
              </p>
            </motion.div>

            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              {...getAnimationProps(0.6)}
              role="region"
              aria-label="Latest cricket news articles"
            >
              {sampleNews.map((article, index) => (
                <motion.div
                  key={article.id}
                  {...(prefersReducedMotion ? {} : {
                    initial: { opacity: 0, y: 20 },
                    animate: { opacity: 1, y: 0 },
                    transition: { duration: 0.5, delay: 0.1 * index }
                  })}
                >
                  <NewsCard 
                    article={article} 
                    featured={index === 0}
                    className={index === 0 ? 'md:col-span-2' : ''}
                  />
                </motion.div>
              ))}
            </motion.div>

            <div className="text-center mt-8">
              <GlassButton variant="secondary" size="lg">
                Read More News
              </GlassButton>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 px-4 mt-16" role="contentinfo">
        <div className="max-w-7xl mx-auto">
          <GlassCard className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg flex items-center justify-center">
                <Trophy className="w-5 h-5 text-white" aria-hidden="true" />
              </div>
              <span className="text-xl font-bold text-white">CricketApp</span>
            </div>
            <p className="text-white/70 mb-4">
              Your ultimate destination for cricket scores, news, and statistics
            </p>
            <nav aria-label="Footer navigation">
              <div className="flex flex-wrap justify-center gap-6 text-sm text-white/60">
                <a href="#" className="hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white/50 rounded">About</a>
                <a href="#" className="hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white/50 rounded">Privacy</a>
                <a href="#" className="hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white/50 rounded">Terms</a>
                <a href="#" className="hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-white/50 rounded">Contact</a>
              </div>
            </nav>
            <div className="mt-6 pt-6 border-t border-white/10 text-xs text-white/50">
              © 2024 CricketApp. All rights reserved.
            </div>
          </GlassCard>
        </div>
      </footer>
    </div>
  )
}

