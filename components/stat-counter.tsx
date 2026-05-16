'use client'

import { useEffect, useState } from 'react'
import { useInView } from 'react-intersection-observer'

interface StatCounterProps {
  value: number
  label: string
  suffix?: string
  duration?: number
}

export function StatCounter({ value, label, suffix = '', duration = 2000 }: StatCounterProps) {
  const [count, setCount] = useState(0)
  const { ref, inView } = useInView({ threshold: 0.5, triggerOnce: true })

  useEffect(() => {
    if (!inView) return

    let start = 0
    const increment = value / (duration / 16)
    const timer = setInterval(() => {
      start += increment
      if (start >= value) {
        setCount(value)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)

    return () => clearInterval(timer)
  }, [inView, value, duration])

  return (
    <div
      ref={ref}
      className="text-center p-6 rounded-lg border border-border/40 bg-background/50 backdrop-blur-sm hover:border-border/80 transition-all duration-300 group"
    >
      <div className="text-4xl font-display font-semibold text-foreground group-hover:text-foreground/90 transition-colors">
        {count}
        {suffix}
      </div>
      <p className="mt-2 text-sm text-foreground/60 group-hover:text-foreground/80 transition-colors">{label}</p>
    </div>
  )
}
