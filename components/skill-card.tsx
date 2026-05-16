'use client'

import { useInView } from 'react-intersection-observer'

interface SkillCardProps {
  title: string
  skills: string[]
  icon?: string
}

export function SkillCard({ title, skills, icon }: SkillCardProps) {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })

  return (
    <div
      ref={ref}
      className={`p-6 rounded-xl border border-border/40 bg-gradient-to-br from-background/80 to-background hover:border-border/80 transition-all duration-300 group ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      } transition-all duration-700`}
    >
      {icon && <div className="text-3xl mb-3">{icon}</div>}
      <h3 className="font-semibold text-foreground group-hover:text-foreground/90">{title}</h3>
      <div className="mt-4 flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span
            key={skill}
            className="px-3 py-1 rounded-full text-xs bg-foreground/10 text-foreground/70 group-hover:bg-foreground/15 transition-colors"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  )
}
