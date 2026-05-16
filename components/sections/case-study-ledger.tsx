'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ScrollReveal } from '@/components/animations/scroll-reveal'

export function CaseStudyLedger() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const figureY = useTransform(scrollYProgress, [0, 1], [60, -60])
  const figureScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.95])

  return (
    <section 
      ref={ref}
      className="border-y border-border/60 bg-[oklch(0.95_0.018_265)]"
    >
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <ScrollReveal className="mb-14 flex flex-wrap items-end justify-between gap-6" variant="slideUp">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Case study · Ledger</p>
            <h2 
              className="mt-3 max-w-2xl text-3xl tracking-tight sm:text-4xl"
              style={{ fontFamily: 'var(--font-display)', fontWeight: 500 }}
            >
              A consumer commerce surface, rebuilt around clarity.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            The full Ledger homepage — hero, category grid, product carousels and editorial footer — captured as a single scrollable mockup.
          </p>
        </ScrollReveal>

        <motion.figure 
          style={{ y: figureY, scale: figureScale, boxShadow: 'var(--shadow-mockup)' }}
          className="rounded-2xl bg-foreground/95 p-2 sm:p-3 hover-elevation"
        >
          <div className="flex items-center gap-1.5 px-2 py-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[oklch(0.7_0.18_25)]"></span>
            <span className="h-2.5 w-2.5 rounded-full bg-[oklch(0.82_0.16_85)]"></span>
            <span className="h-2.5 w-2.5 rounded-full bg-[oklch(0.75_0.16_150)]"></span>
            <span className="ml-3 truncate rounded-md bg-background/15 px-2 py-0.5 text-[10px] text-background/70">
              ledger.studio
            </span>
          </div>
          <div className="h-[640px] overflow-y-auto rounded-lg bg-background">
            <div className="w-full h-full bg-gradient-to-b from-muted/30 to-muted/60 flex items-center justify-center">
              <span className="text-muted-foreground text-sm">Ledger Homepage Mockup</span>
            </div>
          </div>
          <figcaption className="flex items-center justify-between px-3 py-2 text-xs text-background/70">
            <span>Homepage · desktop</span>
            <span className="uppercase tracking-wider">Scroll to explore</span>
          </figcaption>
        </motion.figure>

        <div className="mt-12 grid items-center gap-10 md:grid-cols-[1.6fr_1fr]">
          <figure className="rounded-2xl bg-foreground/95 p-2 sm:p-3" style={{ boxShadow: 'var(--shadow-mockup)' }}>
            <div className="flex items-center gap-1.5 px-2 py-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[oklch(0.7_0.18_25)]"></span>
              <span className="h-2.5 w-2.5 rounded-full bg-[oklch(0.82_0.16_85)]"></span>
              <span className="h-2.5 w-2.5 rounded-full bg-[oklch(0.75_0.16_150)]"></span>
            </div>
            <div className="h-[480px] overflow-y-auto rounded-lg bg-background">
              <div className="w-full h-full bg-gradient-to-b from-muted/40 to-muted/50 flex items-center justify-center">
                <span className="text-muted-foreground text-sm">Product List View</span>
              </div>
            </div>
          </figure>

          <div className="space-y-8">
            <div>
              <h3 className="text-sm uppercase tracking-[0.2em] text-muted-foreground mb-3">The challenge</h3>
              <p className="text-base leading-relaxed text-foreground">
                Ledger&apos;s existing interface prioritized feature density over clarity, making it difficult for new users to understand their financial position at a glance.
              </p>
            </div>

            <div>
              <h3 className="text-sm uppercase tracking-[0.2em] text-muted-foreground mb-3">Our approach</h3>
              <p className="text-base leading-relaxed text-foreground">
                We restructured the information architecture, simplified the transaction model, and introduced a cohesive design system that works seamlessly across web and iOS.
              </p>
            </div>

            <div>
              <h3 className="text-sm uppercase tracking-[0.2em] text-muted-foreground mb-3">The outcome</h3>
              <p className="text-base leading-relaxed text-foreground">
                A 40% reduction in cognitive load, improved user retention, and a foundation for future product expansion.
              </p>
            </div>
          </div>
        </div>

        <ScrollReveal variant="slideUp" className="mt-12 grid gap-8 md:grid-cols-2">
          <figure>
            <div className="rounded-2xl bg-foreground/95 p-2 sm:p-3" style={{ boxShadow: 'var(--shadow-mockup)' }}>
              <div className="flex items-center gap-1.5 px-2 py-1.5">
                <span className="h-2 w-2 rounded-full bg-[oklch(0.7_0.18_25)]"></span>
                <span className="h-2 w-2 rounded-full bg-[oklch(0.82_0.16_85)]"></span>
                <span className="h-2 w-2 rounded-full bg-[oklch(0.75_0.16_150)]"></span>
              </div>
              <div className="h-[420px] overflow-y-auto rounded-lg bg-background">
                <div className="w-full h-full bg-gradient-to-b from-muted/25 to-muted/45 flex items-center justify-center">
                  <span className="text-muted-foreground text-sm">Dashboard View</span>
                </div>
              </div>
            </div>
            <figcaption className="mt-4 flex items-center justify-between text-sm">
              <span className="font-medium text-foreground">Dashboard</span>
              <span className="text-xs uppercase tracking-wider text-muted-foreground">Desktop</span>
            </figcaption>
          </figure>

          <figure>
            <div className="rounded-2xl bg-foreground/95 p-2 sm:p-3" style={{ boxShadow: 'var(--shadow-mockup)' }}>
              <div className="flex items-center gap-1.5 px-2 py-1.5">
                <span className="h-2 w-2 rounded-full bg-[oklch(0.7_0.18_25)]"></span>
                <span className="h-2 w-2 rounded-full bg-[oklch(0.82_0.16_85)]"></span>
                <span className="h-2 w-2 rounded-full bg-[oklch(0.75_0.16_150)]"></span>
              </div>
              <div className="h-[420px] overflow-y-auto rounded-lg bg-background">
                <div className="w-full h-full bg-gradient-to-b from-muted/25 to-muted/45 flex items-center justify-center">
                  <span className="text-muted-foreground text-sm">Mobile View</span>
                </div>
              </div>
            </div>
            <figcaption className="mt-4 flex items-center justify-between text-sm">
              <span className="font-medium text-foreground">Mobile</span>
              <span className="text-xs uppercase tracking-wider text-muted-foreground">iOS App</span>
            </figcaption>
          </figure>
        </ScrollReveal>
      </div>
    </section>
  )
}
