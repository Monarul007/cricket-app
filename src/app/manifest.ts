import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'CricketApp - Live Scores, News & Rankings',
    short_name: 'CricketApp',
    description: 'Experience cricket like never before with live scores, real-time updates, and comprehensive coverage in a stunning glassmorphism interface.',
    start_url: '/',
    display: 'standalone',
    background_color: '#667eea',
    theme_color: '#667eea',
    orientation: 'portrait-primary',
    categories: ['sports', 'news', 'entertainment'],
    lang: 'en',
    dir: 'ltr',
    icons: [
      {
        src: '/icon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: '/icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: '/icon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
    ],
    screenshots: [
      {
        src: '/screenshot-wide.png',
        sizes: '1280x720',
        type: 'image/png',
        form_factor: 'wide',
        label: 'CricketApp Desktop View',
      },
      {
        src: '/screenshot-narrow.png',
        sizes: '750x1334',
        type: 'image/png',
        form_factor: 'narrow',
        label: 'CricketApp Mobile View',
      },
    ],
    shortcuts: [
      {
        name: 'Live Scores',
        short_name: 'Scores',
        description: 'View live cricket scores',
        url: '/scores',
        icons: [{ src: '/icon-scores.png', sizes: '96x96' }],
      },
      {
        name: 'Rankings',
        short_name: 'Rankings',
        description: 'View ICC team rankings',
        url: '/rankings',
        icons: [{ src: '/icon-rankings.png', sizes: '96x96' }],
      },
      {
        name: 'News',
        short_name: 'News',
        description: 'Read latest cricket news',
        url: '/news',
        icons: [{ src: '/icon-news.png', sizes: '96x96' }],
      },
    ],
  }
}

