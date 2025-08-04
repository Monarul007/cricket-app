// Performance monitoring utilities for Core Web Vitals

// TypeScript interfaces for performance entries
interface LayoutShift extends PerformanceEntry {
  value: number
  hadRecentInput: boolean
}

interface PerformanceEventTiming extends PerformanceEntry {
  processingStart: number
}

export interface PerformanceMetric {
  name: string
  value: number
  rating: 'good' | 'needs-improvement' | 'poor'
  timestamp: number
}

// Core Web Vitals thresholds
const THRESHOLDS = {
  LCP: { good: 2500, poor: 4000 },
  FID: { good: 100, poor: 300 },
  CLS: { good: 0.1, poor: 0.25 },
  FCP: { good: 1800, poor: 3000 },
  TTFB: { good: 800, poor: 1800 },
}

function getRating(value: number, thresholds: { good: number; poor: number }): 'good' | 'needs-improvement' | 'poor' {
  if (value <= thresholds.good) return 'good'
  if (value <= thresholds.poor) return 'needs-improvement'
  return 'poor'
}

export function measurePerformance() {
  if (typeof window === 'undefined') return

  // Measure LCP (Largest Contentful Paint)
  const observer = new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      if (entry.entryType === 'largest-contentful-paint') {
        const lcp = entry.startTime
        reportMetric({
          name: 'LCP',
          value: lcp,
          rating: getRating(lcp, THRESHOLDS.LCP),
          timestamp: Date.now(),
        })
      }
    }
  })

  try {
    observer.observe({ type: 'largest-contentful-paint', buffered: true })
  } catch {
    // LCP not supported
  }

  // Measure FID (First Input Delay)
  const fidObserver = new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      if (entry.entryType === 'first-input') {
        const fid = (entry as PerformanceEventTiming).processingStart - entry.startTime
        reportMetric({
          name: 'FID',
          value: fid,
          rating: getRating(fid, THRESHOLDS.FID),
          timestamp: Date.now(),
        })
      }
    }
  })

  try {
    fidObserver.observe({ type: 'first-input', buffered: true })
  } catch {
    // FID not supported
  }

  // Measure CLS (Cumulative Layout Shift)
  let clsValue = 0
  const clsObserver = new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      if (entry.entryType === 'layout-shift' && !(entry as LayoutShift).hadRecentInput) {
        clsValue += (entry as LayoutShift).value
      }
    }
  })

  try {
    clsObserver.observe({ type: 'layout-shift', buffered: true })
  } catch {
    // CLS not supported
  }

  // Report CLS on page unload
  window.addEventListener('beforeunload', () => {
    reportMetric({
      name: 'CLS',
      value: clsValue,
      rating: getRating(clsValue, THRESHOLDS.CLS),
      timestamp: Date.now(),
    })
  })

  // Measure FCP (First Contentful Paint)
  const fcpObserver = new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      if (entry.name === 'first-contentful-paint') {
        const fcp = entry.startTime
        reportMetric({
          name: 'FCP',
          value: fcp,
          rating: getRating(fcp, THRESHOLDS.FCP),
          timestamp: Date.now(),
        })
      }
    }
  })

  try {
    fcpObserver.observe({ type: 'paint', buffered: true })
  } catch {
    // FCP not supported
  }

  // Measure TTFB (Time to First Byte)
  const navigationEntry = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming
  if (navigationEntry) {
    const ttfb = navigationEntry.responseStart - navigationEntry.requestStart
    reportMetric({
      name: 'TTFB',
      value: ttfb,
      rating: getRating(ttfb, THRESHOLDS.TTFB),
      timestamp: Date.now(),
    })
  }
}

function reportMetric(metric: PerformanceMetric) {
  // Log to console in development
  if (process.env.NODE_ENV === 'development') {
    console.log(`${metric.name}: ${metric.value.toFixed(2)}ms (${metric.rating})`)
  }

  // Send to analytics service in production
  if (process.env.NODE_ENV === 'production') {
    // Replace with your analytics service
    // gtag('event', metric.name, {
    //   value: Math.round(metric.value),
    //   metric_rating: metric.rating,
    // })
  }
}

// Utility to measure component render time
export function measureComponentRender(componentName: string) {
  const startTime = performance.now()
  
  return () => {
    const endTime = performance.now()
    const renderTime = endTime - startTime
    
    if (process.env.NODE_ENV === 'development') {
      console.log(`${componentName} render time: ${renderTime.toFixed(2)}ms`)
    }
  }
}

// Utility to measure API call performance
export async function measureApiCall<T>(
  apiCall: () => Promise<T>,
  endpoint: string
): Promise<T> {
  const startTime = performance.now()
  
  try {
    const result = await apiCall()
    const endTime = performance.now()
    const duration = endTime - startTime
    
    if (process.env.NODE_ENV === 'development') {
      console.log(`API call to ${endpoint}: ${duration.toFixed(2)}ms`)
    }
    
    return result
  } catch (error) {
    const endTime = performance.now()
    const duration = endTime - startTime
    
    if (process.env.NODE_ENV === 'development') {
      console.error(`API call to ${endpoint} failed after ${duration.toFixed(2)}ms:`, error)
    }
    
    throw error
  }
}

// Resource loading performance
export function measureResourceLoading() {
  if (typeof window === 'undefined') return

  window.addEventListener('load', () => {
    const resources = performance.getEntriesByType('resource') as PerformanceResourceTiming[]
    
    resources.forEach((resource) => {
      const loadTime = resource.responseEnd - resource.startTime
      
      if (process.env.NODE_ENV === 'development' && loadTime > 1000) {
        console.warn(`Slow resource loading: ${resource.name} took ${loadTime.toFixed(2)}ms`)
      }
    })
  })
}

// Initialize performance monitoring
export function initPerformanceMonitoring() {
  if (typeof window === 'undefined') return

  measurePerformance()
  measureResourceLoading()
  
  // Monitor long tasks
  const longTaskObserver = new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      if (entry.duration > 50) {
        if (process.env.NODE_ENV === 'development') {
          console.warn(`Long task detected: ${entry.duration.toFixed(2)}ms`)
        }
      }
    }
  })

  try {
    longTaskObserver.observe({ type: 'longtask', buffered: true })
  } catch {
    // Long tasks not supported
  }
}

