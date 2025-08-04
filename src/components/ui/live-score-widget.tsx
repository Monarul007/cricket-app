'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Clock, MapPin } from 'lucide-react'
import { GlassCard } from './glass-card'
import { cn } from '@/lib/utils'

interface Team {
  name: string
  shortName: string
  score: string
  overs: string
  flag: string
}

interface Match {
  id: string
  status: 'live' | 'upcoming' | 'completed'
  team1: Team
  team2: Team
  venue: string
  time: string
  format: 'T20' | 'ODI' | 'Test'
  result?: string
}

interface LiveScoreWidgetProps {
  match: Match
  className?: string
}

export function LiveScoreWidget({ match, className }: LiveScoreWidgetProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'live':
        return 'text-green-400'
      case 'upcoming':
        return 'text-blue-400'
      case 'completed':
        return 'text-gray-400'
      default:
        return 'text-white'
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'live':
        return (
          <div className="flex items-center space-x-1 px-2 py-1 bg-green-500/20 border border-green-400/30 rounded-full">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-xs font-medium text-green-400">LIVE</span>
          </div>
        )
      case 'upcoming':
        return (
          <div className="px-2 py-1 bg-blue-500/20 border border-blue-400/30 rounded-full">
            <span className="text-xs font-medium text-blue-400">UPCOMING</span>
          </div>
        )
      case 'completed':
        return (
          <div className="px-2 py-1 bg-gray-500/20 border border-gray-400/30 rounded-full">
            <span className="text-xs font-medium text-gray-400">COMPLETED</span>
          </div>
        )
    }
  }

  return (
    <GlassCard
      className={cn('w-full max-w-md', className)}
      intensity="medium"
      withHover={true}
      withAnimation={true}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <span className="text-sm font-medium text-white/80">{match.format}</span>
          <span className="text-white/60">•</span>
          <div className="flex items-center space-x-1 text-white/60">
            <MapPin size={12} />
            <span className="text-xs">{match.venue}</span>
          </div>
        </div>
        {getStatusBadge(match.status)}
      </div>

      {/* Teams */}
      <div className="space-y-3">
        {/* Team 1 */}
        <motion.div
          className="flex items-center justify-between"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center">
              <span className="text-xs font-bold text-white">{match.team1.flag}</span>
            </div>
            <div>
              <div className="font-semibold text-white">{match.team1.shortName}</div>
              <div className="text-xs text-white/60">{match.team1.name}</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-lg font-bold text-white">{match.team1.score}</div>
            <div className="text-xs text-white/60">{match.team1.overs}</div>
          </div>
        </motion.div>

        {/* VS Divider */}
        <div className="flex items-center justify-center">
          <div className="w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          <span className="px-3 text-xs font-medium text-white/60 bg-black/20 rounded-full">VS</span>
          <div className="w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        </div>

        {/* Team 2 */}
        <motion.div
          className="flex items-center justify-between"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-red-400 to-red-600 rounded-full flex items-center justify-center">
              <span className="text-xs font-bold text-white">{match.team2.flag}</span>
            </div>
            <div>
              <div className="font-semibold text-white">{match.team2.shortName}</div>
              <div className="text-xs text-white/60">{match.team2.name}</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-lg font-bold text-white">{match.team2.score}</div>
            <div className="text-xs text-white/60">{match.team2.overs}</div>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <div className="mt-4 pt-3 border-t border-white/10">
        <div className="flex items-center justify-between text-xs text-white/60">
          <div className="flex items-center space-x-1">
            <Clock size={12} />
            <span>{match.time}</span>
          </div>
          {match.result && (
            <span className={getStatusColor(match.status)}>{match.result}</span>
          )}
        </div>
      </div>
    </GlassCard>
  )
}

// Sample data for demonstration
export const sampleMatches: Match[] = [
  {
    id: '1',
    status: 'live',
    team1: {
      name: 'India',
      shortName: 'IND',
      score: '186/4',
      overs: '18.2/20',
      flag: '🇮🇳'
    },
    team2: {
      name: 'Australia',
      shortName: 'AUS',
      score: '142/8',
      overs: '20/20',
      flag: '🇦🇺'
    },
    venue: 'Melbourne Cricket Ground',
    time: '2:30 PM',
    format: 'T20',
    result: 'India needs 44 runs'
  },
  {
    id: '2',
    status: 'upcoming',
    team1: {
      name: 'England',
      shortName: 'ENG',
      score: '',
      overs: '',
      flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿'
    },
    team2: {
      name: 'Pakistan',
      shortName: 'PAK',
      score: '',
      overs: '',
      flag: '🇵🇰'
    },
    venue: 'Lords Cricket Ground',
    time: '6:00 PM',
    format: 'ODI'
  }
]

