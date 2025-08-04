import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ErrorBoundary } from '@/components/ui/error-boundary'
import { PerformanceMonitor } from '@/components/performance-monitor'

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter'
})

export const metadata: Metadata = {
  title: 'CricketApp - Live Scores, News & Rankings',
  description: 'Experience cricket like never before with live scores, real-time updates, and comprehensive coverage in a stunning glassmorphism interface.',
  keywords: 'cricket, live scores, cricket news, ICC rankings, cricket matches, sports',
  authors: [{ name: 'CricketApp Team' }],
  creator: 'CricketApp',
  publisher: 'CricketApp',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://cricketapp.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'CricketApp - Live Scores, News & Rankings',
    description: 'Experience cricket like never before with live scores, real-time updates, and comprehensive coverage in a stunning glassmorphism interface.',
    url: 'https://cricketapp.com',
    siteName: 'CricketApp',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'CricketApp - Live Cricket Scores and News',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CricketApp - Live Scores, News & Rankings',
    description: 'Experience cricket like never before with live scores, real-time updates, and comprehensive coverage.',
    images: ['/og-image.jpg'],
    creator: '@cricketapp',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#667eea" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        
        {/* Preload critical resources */}
        <link rel="preload" href="/fonts/inter-var.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        
        {/* DNS prefetch for external resources */}
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        <link rel="dns-prefetch" href="//images.unsplash.com" />
      </head>
      <body className={`${inter.className} antialiased`}>
        <ErrorBoundary>
          <div id="root">
            {children}
          </div>
        </ErrorBoundary>
        <PerformanceMonitor />
      </body>
    </html>
  )
}

