'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Filter, Search, Calendar, Trophy, Clock } from 'lucide-react'
import { GlassNavigation } from '@/components/ui/glass-navigation'
import { GlassCard } from '@/components/ui/glass-card'
import { GlassButton } from '@/components/ui/glass-button'
import { LiveScoreWidget } from '@/components/ui/live-score-widget'

// Extended match data for the scores page
const allMatches = [
  {
    id: '1',
    status: 'live' as const,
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
    format: 'T20' as const,
    result: 'India needs 44 runs'
  },
  {
    id: '2',
    status: 'upcoming' as const,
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
    format: 'ODI' as const
  },
  {
    id: '3',
    status: 'live' as const,
    team1: {
      name: 'South Africa',
      shortName: 'SA',
      score: '245/6',
      overs: '45.3/50',
      flag: '🇿🇦'
    },
    team2: {
      name: 'New Zealand',
      shortName: 'NZ',
      score: '198/10',
      overs: '42.1/50',
      flag: '🇳🇿'
    },
    venue: 'Cape Town Stadium',
    time: '11:00 AM',
    format: 'ODI' as const,
    result: 'SA won by 47 runs'
  },
  {
    id: '4',
    status: 'completed' as const,
    team1: {
      name: 'West Indies',
      shortName: 'WI',
      score: '167/8',
      overs: '20/20',
      flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿'
    },
    team2: {
      name: 'Bangladesh',
      shortName: 'BAN',
      score: '145/9',
      overs: '20/20',
      flag: '🇧🇩'
    },
    venue: 'Kensington Oval',
    time: 'Yesterday',
    format: 'T20' as const,
    result: 'WI won by 22 runs'
  },
  {
    id: '5',
    status: 'upcoming' as const,
    team1: {
      name: 'Sri Lanka',
      shortName: 'SL',
      score: '',
      overs: '',
      flag: '🇱🇰'
    },
    team2: {
      name: 'Afghanistan',
      shortName: 'AFG',
      score: '',
      overs: '',
      flag: '🇦🇫'
    },
    venue: 'Galle International Stadium',
    time: 'Tomorrow 2:00 PM',
    format: 'Test' as const
  },
  {
    id: '6',
    status: 'live' as const,
    team1: {
      name: 'Ireland',
      shortName: 'IRE',
      score: '89/3',
      overs: '12.4/20',
      flag: '🇮🇪'
    },
    team2: {
      name: 'Scotland',
      shortName: 'SCO',
      score: '156/7',
      overs: '20/20',
      flag: '🏴󠁧󠁢󠁳󠁣󠁴󠁿'
    },
    venue: 'Dublin Cricket Ground',
    time: '4:15 PM',
    format: 'T20' as const,
    result: 'IRE needs 68 runs'
  }
]

const filterOptions = [
  { label: 'All Matches', value: 'all' },
  { label: 'Live', value: 'live' },
  { label: 'Upcoming', value: 'upcoming' },
  { label: 'Completed', value: 'completed' }
]

const formatOptions = [
  { label: 'All Formats', value: 'all' },
  { label: 'T20', value: 'T20' },
  { label: 'ODI', value: 'ODI' },
  { label: 'Test', value: 'Test' }
]

export default function ScoresPage() {
  const [statusFilter, setStatusFilter] = useState('all')
  const [formatFilter, setFormatFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredMatches = allMatches.filter(match => {
    const statusMatch = statusFilter === 'all' || match.status === statusFilter
    const formatMatch = formatFilter === 'all' || match.format === formatFilter
    const searchMatch = searchQuery === '' || 
      match.team1.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      match.team2.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      match.venue.toLowerCase().includes(searchQuery.toLowerCase())
    
    return statusMatch && formatMatch && searchMatch
  })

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
              Live Cricket Scores
            </h1>
            <p className="text-lg text-white/70 max-w-2xl mx-auto">
              Real-time updates from cricket matches around the world
            </p>
          </motion.div>

          {/* Filters and Search */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <GlassCard className="mb-8">
              <div className="flex flex-col md:flex-row gap-4 items-center">
                {/* Search */}
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/60" size={20} />
                  <input
                    type="text"
                    placeholder="Search teams or venues..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent"
                  />
                </div>

                {/* Status Filter */}
                <div className="flex items-center space-x-2">
                  <Filter className="text-white/60" size={20} />
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-white/50"
                  >
                    {filterOptions.map(option => (
                      <option key={option.value} value={option.value} className="bg-gray-800">
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Format Filter */}
                <div className="flex items-center space-x-2">
                  <Trophy className="text-white/60" size={20} />
                  <select
                    value={formatFilter}
                    onChange={(e) => setFormatFilter(e.target.value)}
                    className="bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-white/50"
                  >
                    {formatOptions.map(option => (
                      <option key={option.value} value={option.value} className="bg-gray-800">
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </section>

      {/* Matches Grid */}
      <section className="pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          {filteredMatches.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <GlassCard className="text-center py-12">
                <Clock className="w-16 h-16 text-white/40 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">No matches found</h3>
                <p className="text-white/60">Try adjusting your filters or search terms</p>
              </GlassCard>
            </motion.div>
          ) : (
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {filteredMatches.map((match, index) => (
                <motion.div
                  key={match.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 * index }}
                >
                  <LiveScoreWidget match={match} />
                </motion.div>
              ))}
            </motion.div>
          )}

          {/* Load More Button */}
          {filteredMatches.length > 0 && (
            <motion.div
              className="text-center mt-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <GlassButton variant="secondary" size="lg">
                <Calendar className="mr-2" size={20} />
                Load More Matches
              </GlassButton>
            </motion.div>
          )}
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <GlassCard className="text-center p-4">
              <div className="text-2xl font-bold text-green-400 mb-1">
                {allMatches.filter(m => m.status === 'live').length}
              </div>
              <div className="text-sm text-white/70">Live Now</div>
            </GlassCard>
            
            <GlassCard className="text-center p-4">
              <div className="text-2xl font-bold text-blue-400 mb-1">
                {allMatches.filter(m => m.status === 'upcoming').length}
              </div>
              <div className="text-sm text-white/70">Upcoming</div>
            </GlassCard>
            
            <GlassCard className="text-center p-4">
              <div className="text-2xl font-bold text-gray-400 mb-1">
                {allMatches.filter(m => m.status === 'completed').length}
              </div>
              <div className="text-sm text-white/70">Completed</div>
            </GlassCard>
            
            <GlassCard className="text-center p-4">
              <div className="text-2xl font-bold text-purple-400 mb-1">
                {allMatches.length}
              </div>
              <div className="text-sm text-white/70">Total</div>
            </GlassCard>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

