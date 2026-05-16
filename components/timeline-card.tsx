'use client'

import { useInView } from 'react-intersection-observer'

interface TimelineCardProps {
  year: string
  title: string
  description: string
  company: string
  isLeft?: boolean
}

export function TimelineCard({ year, title, description, company, isLeft = false }: TimelineCardProps) {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })

  return (
    <div
      ref={ref}
      className={`flex gap-6 mb-12 ${isLeft ? 'flex-row' : 'flex-row-reverse'} items-start animate-fade-in-up ${
        inView ? 'opacity-100' : 'opacity-0'
      } transition-opacity duration-700`}
    >
      <div className="flex-1">
        <div className="p-6 rounded-xl border border-border/40 bg-gradient-to-br from-background via-background to-background/80 hover:border-border/80 transition-all duration-300 group">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-foreground/10 text-foreground/80 group-hover:bg-foreground/20 transition-colors">
            {year}
          </span>
          <h3 className="mt-3 text-lg font-semibold text-foreground">{title}</h3>
          <p className="mt-1 text-sm text-foreground/60 font-medium">{company}</p>
          <p className="mt-3 text-sm text-foreground/70 leading-relaxed">{description}</p>
        </div>
      </div>
      <div className="flex flex-col items-center">
        <div className="h-4 w-4 rounded-full bg-foreground border-4 border-background"></div>
        <div className="h-16 w-0.5 bg-gradient-to-b from-foreground/40 to-transparent"></div>
      </div>
    </div>
  )
}
