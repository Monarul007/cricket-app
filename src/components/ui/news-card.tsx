'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Clock, User, ArrowRight } from 'lucide-react'
import { GlassCard } from './glass-card'
import { cn } from '@/lib/utils'

interface NewsArticle {
  id: string
  title: string
  excerpt: string
  author: string
  publishedAt: string
  imageUrl: string
  category: string
  readTime: string
}

interface NewsCardProps {
  article: NewsArticle
  className?: string
  featured?: boolean
}

export function NewsCard({ article, className, featured = false }: NewsCardProps) {
  const cardClasses = cn(
    'group cursor-pointer overflow-hidden',
    featured ? 'col-span-2 row-span-2' : '',
    className
  )

  return (
    <GlassCard
      className={cardClasses}
      intensity="medium"
      withHover={true}
      withAnimation={true}
    >
      <div className={cn('flex flex-col h-full', featured ? 'md:flex-row' : '')}>
        {/* Image */}
        <div className={cn(
          'relative overflow-hidden rounded-lg',
          featured ? 'md:w-1/2 h-48 md:h-auto' : 'h-40 mb-4'
        )}>
          <motion.img
            src={article.imageUrl}
            alt={article.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5 }}
          />
          
          {/* Category Badge */}
          <div className="absolute top-3 left-3">
            <span className="px-2 py-1 bg-blue-500/80 backdrop-blur-sm border border-blue-400/30 rounded-full text-xs font-medium text-white">
              {article.category}
            </span>
          </div>

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        </div>

        {/* Content */}
        <div className={cn(
          'flex flex-col justify-between flex-1',
          featured ? 'md:pl-6' : ''
        )}>
          <div>
            {/* Title */}
            <motion.h3
              className={cn(
                'font-bold text-white line-clamp-2 group-hover:text-blue-300 transition-colors duration-300',
                featured ? 'text-xl md:text-2xl mb-3' : 'text-lg mb-2'
              )}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              {article.title}
            </motion.h3>

            {/* Excerpt */}
            <motion.p
              className={cn(
                'text-white/70 line-clamp-3',
                featured ? 'text-base mb-4' : 'text-sm mb-3'
              )}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              {article.excerpt}
            </motion.p>
          </div>

          {/* Footer */}
          <motion.div
            className="flex items-center justify-between pt-3 border-t border-white/10"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="flex items-center space-x-4 text-xs text-white/60">
              <div className="flex items-center space-x-1">
                <User size={12} />
                <span>{article.author}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock size={12} />
                <span>{article.publishedAt}</span>
              </div>
              <span>{article.readTime}</span>
            </div>

            {/* Read More Arrow */}
            <motion.div
              className="flex items-center space-x-1 text-blue-400 group-hover:text-blue-300 transition-colors duration-300"
              whileHover={{ x: 5 }}
            >
              <span className="text-xs font-medium">Read More</span>
              <ArrowRight size={12} />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </GlassCard>
  )
}

// Sample news data
export const sampleNews: NewsArticle[] = [
  {
    id: '1',
    title: 'India Wins Thrilling T20 Match Against Australia',
    excerpt: 'In a nail-biting finish at the Melbourne Cricket Ground, India secured a 6-wicket victory with just 2 balls to spare. Virat Kohli\'s brilliant 89* guided the team home.',
    author: 'John Smith',
    publishedAt: '2 hours ago',
    imageUrl: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800&h=600&fit=crop',
    category: 'Match Report',
    readTime: '3 min read'
  },
  {
    id: '2',
    title: 'ICC Rankings Update: New Number One in Test Cricket',
    excerpt: 'The latest ICC Test rankings see a major shake-up as Australia climbs to the top spot following their series victory.',
    author: 'Sarah Johnson',
    publishedAt: '4 hours ago',
    imageUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop',
    category: 'Rankings',
    readTime: '2 min read'
  },
  {
    id: '3',
    title: 'World Cup 2024: Schedule and Venues Announced',
    excerpt: 'The ICC has officially announced the complete schedule for the upcoming Cricket World Cup 2024, featuring 10 teams across 8 venues.',
    author: 'Mike Wilson',
    publishedAt: '6 hours ago',
    imageUrl: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=800&h=600&fit=crop',
    category: 'World Cup',
    readTime: '5 min read'
  }
]

