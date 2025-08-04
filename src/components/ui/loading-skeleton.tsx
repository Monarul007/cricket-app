'use client'

import React from 'react'
import { cn } from '@/lib/utils'

interface SkeletonProps {
  className?: string
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        'animate-pulse rounded-md bg-white/10 skeleton',
        className
      )}
    />
  )
}

export function LiveScoreWidgetSkeleton() {
  return (
    <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-xl p-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Skeleton className="h-4 w-8" />
            <Skeleton className="h-3 w-24" />
          </div>
          <Skeleton className="h-6 w-16 rounded-full" />
        </div>

        {/* Teams */}
        <div className="space-y-3">
          {/* Team 1 */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Skeleton className="w-8 h-8 rounded-full" />
              <div>
                <Skeleton className="h-4 w-12 mb-1" />
                <Skeleton className="h-3 w-20" />
              </div>
            </div>
            <div className="text-right">
              <Skeleton className="h-5 w-16 mb-1" />
              <Skeleton className="h-3 w-12" />
            </div>
          </div>

          {/* VS Divider */}
          <div className="flex items-center justify-center">
            <div className="w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            <span className="px-3 text-xs font-medium text-white/60 bg-black/20 rounded-full">VS</span>
            <div className="w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          </div>

          {/* Team 2 */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Skeleton className="w-8 h-8 rounded-full" />
              <div>
                <Skeleton className="h-4 w-12 mb-1" />
                <Skeleton className="h-3 w-20" />
              </div>
            </div>
            <div className="text-right">
              <Skeleton className="h-5 w-16 mb-1" />
              <Skeleton className="h-3 w-12" />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-4 pt-3 border-t border-white/10">
          <div className="flex items-center justify-between">
            <Skeleton className="h-3 w-16" />
            <Skeleton className="h-3 w-24" />
          </div>
        </div>
      </div>
    </div>
  )
}

export function NewsCardSkeleton({ featured = false }: { featured?: boolean }) {
  return (
    <div className={cn(
      'backdrop-blur-md bg-white/10 border border-white/20 rounded-xl p-6 relative overflow-hidden',
      featured ? 'col-span-2 row-span-2' : ''
    )}>
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
      <div className="relative z-10">
        <div className={cn('flex flex-col h-full', featured ? 'md:flex-row' : '')}>
          {/* Image */}
          <Skeleton className={cn(
            'rounded-lg',
            featured ? 'md:w-1/2 h-48 md:h-auto mb-4 md:mb-0' : 'h-40 mb-4'
          )} />

          {/* Content */}
          <div className={cn(
            'flex flex-col justify-between flex-1',
            featured ? 'md:pl-6' : ''
          )}>
            <div>
              {/* Title */}
              <Skeleton className={cn(
                'mb-2',
                featured ? 'h-6 md:h-8' : 'h-5'
              )} />
              <Skeleton className={cn(
                'mb-3',
                featured ? 'h-6 md:h-8 w-3/4' : 'h-5 w-2/3'
              )} />

              {/* Excerpt */}
              <div className="space-y-2 mb-3">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
                <Skeleton className="h-4 w-4/6" />
              </div>
            </div>

            {/* Footer */}
            <div className="pt-3 border-t border-white/10">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <Skeleton className="h-3 w-16" />
                  <Skeleton className="h-3 w-20" />
                  <Skeleton className="h-3 w-12" />
                </div>
                <Skeleton className="h-3 w-16" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function RankingTableSkeleton() {
  return (
    <div className="backdrop-blur-md bg-white/10 border border-white/20 rounded-xl overflow-hidden">
      {/* Table Header */}
      <div className="grid grid-cols-7 gap-4 p-4 border-b border-white/10">
        <Skeleton className="h-4 w-12" />
        <div className="col-span-2">
          <Skeleton className="h-4 w-16" />
        </div>
        <Skeleton className="h-4 w-12" />
        <Skeleton className="h-4 w-12" />
        <Skeleton className="h-4 w-16" />
        <Skeleton className="h-4 w-12" />
      </div>

      {/* Table Body */}
      <div className="divide-y divide-white/10">
        {Array.from({ length: 10 }).map((_, index) => (
          <div key={index} className="grid grid-cols-7 gap-4 p-4">
            {/* Rank */}
            <Skeleton className="w-8 h-8 rounded-full" />

            {/* Team */}
            <div className="col-span-2 flex items-center space-x-3">
              <Skeleton className="w-6 h-6 rounded" />
              <div>
                <Skeleton className="h-4 w-20 mb-1" />
                <Skeleton className="h-3 w-12" />
              </div>
            </div>

            {/* Points */}
            <div className="text-center">
              <Skeleton className="h-4 w-12 mb-1 mx-auto" />
              <Skeleton className="h-3 w-8 mx-auto" />
            </div>

            {/* Rating */}
            <div className="text-center">
              <Skeleton className="h-4 w-8 mb-1 mx-auto" />
              <Skeleton className="h-3 w-8 mx-auto" />
            </div>

            {/* Matches */}
            <div className="text-center">
              <Skeleton className="h-4 w-6 mb-1 mx-auto" />
              <Skeleton className="h-3 w-12 mx-auto" />
            </div>

            {/* Change */}
            <div className="text-center">
              <Skeleton className="h-4 w-4 mx-auto" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

