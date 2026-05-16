'use client'

import { useInView } from 'react-intersection-observer'

interface CompanyCardProps {
  name: string
  role: string
  period: string
  description: string
  achievements: string[]
}

export function CompanyCard({ name, role, period, description, achievements }: CompanyCardProps) {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })

  return (
    <div
      ref={ref}
      className={`p-8 rounded-xl border border-border/40 bg-gradient-to-br from-background via-background to-background/50 hover:border-border/80 transition-all duration-300 group ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      } transition-all duration-700 delay-100`}
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-xl font-semibold text-foreground group-hover:text-foreground/90">{name}</h3>
          <p className="text-sm text-foreground/60 mt-1">{role}</p>
        </div>
        <span className="text-xs font-medium text-foreground/50 bg-foreground/10 px-3 py-1 rounded-full">
          {period}
        </span>
      </div>
      
      <p className="text-sm text-foreground/70 leading-relaxed mb-4">{description}</p>
      
      <div className="space-y-2">
        <p className="text-xs font-semibold text-foreground/60 uppercase tracking-wide">Key Achievements</p>
        <ul className="space-y-2">
          {achievements.map((achievement, i) => (
            <li key={i} className="flex gap-3 text-sm text-foreground/70 group-hover:text-foreground/80 transition-colors">
              <span className="text-foreground/40 mt-1">•</span>
              <span>{achievement}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
