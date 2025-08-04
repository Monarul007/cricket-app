'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Trophy, TrendingUp, TrendingDown, Minus, BarChart3 } from 'lucide-react'
import { GlassNavigation } from '@/components/ui/glass-navigation'
import { GlassCard } from '@/components/ui/glass-card'
import { GlassButton } from '@/components/ui/glass-button'

interface TeamRanking {
  rank: number
  team: string
  flag: string
  points: number
  rating: number
  matches: number
  change: number
}

const testRankings: TeamRanking[] = [
  { rank: 1, team: 'Australia', flag: '🇦🇺', points: 4564, rating: 114, matches: 40, change: 2 },
  { rank: 2, team: 'India', flag: '🇮🇳', points: 4401, rating: 110, matches: 40, change: -1 },
  { rank: 3, team: 'England', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', points: 4347, rating: 109, matches: 40, change: -1 },
  { rank: 4, team: 'South Africa', flag: '🇿🇦', points: 4145, rating: 104, matches: 40, change: 1 },
  { rank: 5, team: 'New Zealand', flag: '🇳🇿', points: 3846, rating: 96, matches: 40, change: 0 },
  { rank: 6, team: 'Pakistan', flag: '🇵🇰', points: 3542, rating: 89, matches: 40, change: 1 },
  { rank: 7, team: 'West Indies', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', points: 3234, rating: 81, matches: 40, change: -1 },
  { rank: 8, team: 'Sri Lanka', flag: '🇱🇰', points: 2987, rating: 75, matches: 40, change: 0 },
  { rank: 9, team: 'Bangladesh', flag: '🇧🇩', points: 2654, rating: 66, matches: 40, change: 0 },
  { rank: 10, team: 'Afghanistan', flag: '🇦🇫', points: 2234, rating: 56, matches: 40, change: 0 }
]

const odiRankings: TeamRanking[] = [
  { rank: 1, team: 'India', flag: '🇮🇳', points: 4321, rating: 108, matches: 40, change: 0 },
  { rank: 2, team: 'Australia', flag: '🇦🇺', points: 4156, rating: 104, matches: 40, change: 1 },
  { rank: 3, team: 'England', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', points: 3987, rating: 100, matches: 40, change: -1 },
  { rank: 4, team: 'New Zealand', flag: '🇳🇿', points: 3765, rating: 94, matches: 40, change: 0 },
  { rank: 5, team: 'Pakistan', flag: '🇵🇰', points: 3543, rating: 89, matches: 40, change: 2 },
  { rank: 6, team: 'South Africa', flag: '🇿🇦', points: 3421, rating: 86, matches: 40, change: -1 },
  { rank: 7, team: 'Bangladesh', flag: '🇧🇩', points: 3198, rating: 80, matches: 40, change: -1 },
  { rank: 8, team: 'Sri Lanka', flag: '🇱🇰', points: 2987, rating: 75, matches: 40, change: 0 },
  { rank: 9, team: 'West Indies', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', points: 2765, rating: 69, matches: 40, change: 0 },
  { rank: 10, team: 'Afghanistan', flag: '🇦🇫', points: 2543, rating: 64, matches: 40, change: 0 }
]

const t20Rankings: TeamRanking[] = [
  { rank: 1, team: 'India', flag: '🇮🇳', points: 4567, rating: 114, matches: 40, change: 0 },
  { rank: 2, team: 'England', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', points: 4234, rating: 106, matches: 40, change: 1 },
  { rank: 3, team: 'Pakistan', flag: '🇵🇰', points: 4123, rating: 103, matches: 40, change: -1 },
  { rank: 4, team: 'Australia', flag: '🇦🇺', points: 3987, rating: 100, matches: 40, change: 0 },
  { rank: 5, team: 'South Africa', flag: '🇿🇦', points: 3765, rating: 94, matches: 40, change: 1 },
  { rank: 6, team: 'New Zealand', flag: '🇳🇿', points: 3654, rating: 91, matches: 40, change: -1 },
  { rank: 7, team: 'West Indies', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', points: 3432, rating: 86, matches: 40, change: 0 },
  { rank: 8, team: 'Sri Lanka', flag: '🇱🇰', points: 3234, rating: 81, matches: 40, change: 0 },
  { rank: 9, team: 'Bangladesh', flag: '🇧🇩', points: 3012, rating: 75, matches: 40, change: 0 },
  { rank: 10, team: 'Afghanistan', flag: '🇦🇫', points: 2876, rating: 72, matches: 40, change: 0 }
]

const formatTabs = [
  { id: 'test', label: 'Test', data: testRankings },
  { id: 'odi', label: 'ODI', data: odiRankings },
  { id: 't20', label: 'T20I', data: t20Rankings }
]

export default function RankingsPage() {
  const [activeFormat, setActiveFormat] = useState('test')
  
  const currentRankings = formatTabs.find(tab => tab.id === activeFormat)?.data || testRankings

  const getChangeIcon = (change: number) => {
    if (change > 0) return <TrendingUp className="w-4 h-4 text-green-400" />
    if (change < 0) return <TrendingDown className="w-4 h-4 text-red-400" />
    return <Minus className="w-4 h-4 text-gray-400" />
  }

  const getChangeColor = (change: number) => {
    if (change > 0) return 'text-green-400'
    if (change < 0) return 'text-red-400'
    return 'text-gray-400'
  }

  return (
    <div className="min-h-screen">
      <GlassNavigation />
      
      {/* Header */}
      <section className="pt-24 pb-8 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              ICC Team Rankings
            </h1>
            <p className="text-lg text-white/70 max-w-2xl mx-auto">
              Official ICC team rankings across all formats of international cricket
            </p>
          </motion.div>

          {/* Format Tabs */}
          <motion.div
            className="flex justify-center mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <GlassCard className="p-2">
              <div className="flex space-x-2">
                {formatTabs.map((tab) => (
                  <GlassButton
                    key={tab.id}
                    variant={activeFormat === tab.id ? 'primary' : 'ghost'}
                    onClick={() => setActiveFormat(tab.id)}
                    className="px-6 py-2"
                  >
                    {tab.label}
                  </GlassButton>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </section>

      {/* Rankings Table */}
      <section className="pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <GlassCard className="overflow-hidden">
              {/* Table Header */}
              <div className="grid grid-cols-7 gap-4 p-4 border-b border-white/10 font-semibold text-white/80 text-sm">
                <div className="flex items-center space-x-2">
                  <Trophy className="w-4 h-4" />
                  <span>Rank</span>
                </div>
                <div className="col-span-2">Team</div>
                <div className="text-center">Points</div>
                <div className="text-center">Rating</div>
                <div className="text-center">Matches</div>
                <div className="text-center">Change</div>
              </div>

              {/* Table Body */}
              <div className="divide-y divide-white/10">
                {currentRankings.map((team, index) => (
                  <motion.div
                    key={team.team}
                    className="grid grid-cols-7 gap-4 p-4 hover:bg-white/5 transition-colors duration-300"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.05 * index }}
                  >
                    {/* Rank */}
                    <div className="flex items-center">
                      <div className={`
                        w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm
                        ${team.rank <= 3 ? 'bg-gradient-to-br from-yellow-400 to-yellow-600 text-black' : 'bg-white/10 text-white'}
                      `}>
                        {team.rank}
                      </div>
                    </div>

                    {/* Team */}
                    <div className="col-span-2 flex items-center space-x-3">
                      <span className="text-2xl">{team.flag}</span>
                      <div>
                        <div className="font-semibold text-white">{team.team}</div>
                        <div className="text-xs text-white/60">Team</div>
                      </div>
                    </div>

                    {/* Points */}
                    <div className="text-center">
                      <div className="font-semibold text-white">{team.points.toLocaleString()}</div>
                      <div className="text-xs text-white/60">Points</div>
                    </div>

                    {/* Rating */}
                    <div className="text-center">
                      <div className="font-semibold text-white">{team.rating}</div>
                      <div className="text-xs text-white/60">Rating</div>
                    </div>

                    {/* Matches */}
                    <div className="text-center">
                      <div className="font-semibold text-white">{team.matches}</div>
                      <div className="text-xs text-white/60">Matches</div>
                    </div>

                    {/* Change */}
                    <div className="text-center">
                      <div className="flex items-center justify-center space-x-1">
                        {getChangeIcon(team.change)}
                        <span className={`font-semibold ${getChangeColor(team.change)}`}>
                          {team.change === 0 ? '-' : Math.abs(team.change)}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          {/* Rankings Summary */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <GlassCard className="text-center">
              <div className="w-12 h-12 mx-auto mb-3 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-xl flex items-center justify-center">
                <Trophy className="w-6 h-6 text-black" />
              </div>
              <div className="text-2xl font-bold text-white mb-1">
                {currentRankings[0]?.team}
              </div>
              <div className="text-sm text-white/70">
                Current #1 in {formatTabs.find(tab => tab.id === activeFormat)?.label}
              </div>
            </GlassCard>

            <GlassCard className="text-center">
              <div className="w-12 h-12 mx-auto mb-3 bg-gradient-to-br from-green-400 to-green-600 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div className="text-2xl font-bold text-white mb-1">
                {currentRankings.filter(team => team.change > 0).length}
              </div>
              <div className="text-sm text-white/70">
                Teams moved up
              </div>
            </GlassCard>

            <GlassCard className="text-center">
              <div className="w-12 h-12 mx-auto mb-3 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <div className="text-2xl font-bold text-white mb-1">
                {currentRankings[0]?.rating}
              </div>
              <div className="text-sm text-white/70">
                Highest rating
              </div>
            </GlassCard>
          </motion.div>

          {/* Last Updated */}
          <motion.div
            className="text-center mt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <GlassCard className="inline-block px-6 py-3">
              <div className="text-sm text-white/60">
                Last updated: January 15, 2024 • Next update: February 1, 2024
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

