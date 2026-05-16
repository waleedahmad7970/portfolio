'use client'

import Link from 'next/link'
import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import { ScrollReveal } from '@/components/animations/scroll-reveal'

export function WorkShowcase() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const projects = [
    {
      id: 1,
      number: '01',
      category: 'Fintech',
      year: '2025',
      title: 'Ledger',
      description: 'A consumer wallet rebuilt around clarity. Restructured information architecture, redesigned the transaction model and shipped a unified design system across web and iOS.',
      gradient: 'linear-gradient(135deg, oklch(0.94 0.02 90), oklch(0.96 0.015 60))',
    },
    {
      id: 2,
      number: '02',
      category: 'E-commerce',
      year: '2024',
      title: 'Pairwin',
      description: 'An editorial commerce brand redrawn end to end. Rebuilt the entire storefront with a focus on product discovery, curated collections and seamless checkout.',
      gradient: 'linear-gradient(135deg, oklch(0.96 0.012 85), oklch(0.97 0.018 110))',
    },
    {
      id: 3,
      number: '03',
      category: 'Analytics',
      year: '2024',
      title: 'Vercel Analytics',
      description: 'A Series B analytics platform for product teams. Redesigned the dashboard, implemented real-time data visualizations and built a comprehensive design system.',
      gradient: 'linear-gradient(135deg, oklch(0.95 0.016 250), oklch(0.97 0.012 280))',
    },
  ]

  return (
    <section 
      ref={ref}
      className="mx-auto max-w-6xl px-6 py-24 md:py-32"
    >
      <ScrollReveal className="mb-16 flex items-end justify-between gap-8">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Selected work</p>
          <h2 
            className="mt-3 text-3xl tracking-tight sm:text-4xl"
            style={{ fontFamily: 'var(--font-display)', fontWeight: 500 }}
          >
            Three recent case studies
          </h2>
        </div>
        <span className="hidden text-sm text-muted-foreground sm:block">2024 — 2025</span>
      </ScrollReveal>

      <div className="space-y-32">
        {projects.map((project, index) => (
          <ScrollReveal
            key={project.id}
            delay={index * 0.2}
            className="group"
          >
            <article className="transition-all duration-500">
            <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  {project.number} · {project.category} · {project.year}
                </p>
                <h3 
                  className="mt-2 text-3xl tracking-tight sm:text-4xl"
                  style={{ fontFamily: 'var(--font-display)', fontWeight: 500 }}
                >
                  {project.title}
                </h3>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>
            </div>

            <Link 
              href={`/work/${project.id}`}
              className="relative block overflow-hidden rounded-3xl px-6 py-12 sm:px-12 sm:py-16 hover-elevation glow-on-hover"
              style={{ background: project.gradient }}
            >
              <div className="grid items-center gap-10 md:grid-cols-[1.6fr_1fr]">
                <div className="rounded-2xl bg-foreground/95 p-2 sm:p-3" style={{ boxShadow: 'var(--shadow-mockup)' }}>
                  <div className="flex items-center gap-1.5 px-2 py-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-[oklch(0.7_0.18_25)]"></span>
                    <span className="h-2.5 w-2.5 rounded-full bg-[oklch(0.82_0.16_85)]"></span>
                    <span className="h-2.5 w-2.5 rounded-full bg-[oklch(0.75_0.16_150)]"></span>
                  </div>
                  <div className="overflow-hidden rounded-lg bg-background h-64 sm:h-72">
                    <div className="w-full h-full bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center">
                      <span className="text-muted-foreground text-sm">{project.title} Interface</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-foreground/60 mb-2">Key highlights</p>
                    <ul className="space-y-2 text-sm text-foreground/80">
                      <li>✓ Information Architecture</li>
                      <li>✓ Design System</li>
                      <li>✓ Web & Mobile</li>
                    </ul>
                  </div>
                  <button className="text-sm font-medium text-foreground hover:text-foreground/80 transition-colors group-hover:underline">
                    View case study →
                  </button>
                </div>
              </div>
            </Link>
            </article>
          </ScrollReveal>
        ))}
      </div>
    </section>
  )
}
