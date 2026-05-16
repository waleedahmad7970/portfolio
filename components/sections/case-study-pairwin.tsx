'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ScrollReveal } from '@/components/animations/scroll-reveal'

export function CaseStudyPairwin() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const containerScale = useTransform(scrollYProgress, [0, 1], [0.95, 1.05])
  const containerOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.5, 1, 1, 0.5])

  return (
    <section 
      ref={ref}
      className="border-y border-border/60 bg-[oklch(0.96_0.012_85)]"
    >
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <ScrollReveal className="mb-14 flex flex-wrap items-end justify-between gap-6" variant="slideUp">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Case study · Pairwin</p>
            <h2 
              className="mt-3 max-w-2xl text-3xl tracking-tight sm:text-4xl"
              style={{ fontFamily: 'var(--font-display)', fontWeight: 500 }}
            >
              A full storefront, redrawn end to end.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Three core surfaces from the Pairwin rebuild — homepage, category browse and product detail — shipped together in a single release.
          </p>
        </ScrollReveal>

        <div className="grid gap-8 md:grid-cols-3">
          <ScrollReveal delay={0} variant="scaleUp">
            <figure>
            <div className="rounded-2xl bg-foreground/95 p-2" style={{ boxShadow: 'var(--shadow-mockup)' }}>
              <div className="flex items-center gap-1.5 px-2 py-1.5">
                <span className="h-2 w-2 rounded-full bg-[oklch(0.7_0.18_25)]"></span>
                <span className="h-2 w-2 rounded-full bg-[oklch(0.82_0.16_85)]"></span>
                <span className="h-2 w-2 rounded-full bg-[oklch(0.75_0.16_150)]"></span>
              </div>
              <div className="h-[420px] overflow-y-auto rounded-lg bg-background">
                <div className="w-full h-full bg-gradient-to-b from-muted/30 to-muted/50 flex items-center justify-center">
                  <span className="text-muted-foreground text-sm">Homepage</span>
                </div>
              </div>
            </div>
            <figcaption className="mt-4 flex items-center justify-between text-sm">
              <span className="font-medium text-foreground">Home</span>
              <span className="text-xs uppercase tracking-wider text-muted-foreground">Scroll to explore</span>
            </figcaption>
          </figure>
          </ScrollReveal>

          <ScrollReveal delay={0.1} variant="scaleUp">
            <figure>
              <div className="rounded-2xl bg-foreground/95 p-2" style={{ boxShadow: 'var(--shadow-mockup)' }}>
                <div className="flex items-center gap-1.5 px-2 py-1.5">
                  <span className="h-2 w-2 rounded-full bg-[oklch(0.7_0.18_25)]"></span>
                  <span className="h-2 w-2 rounded-full bg-[oklch(0.82_0.16_85)]"></span>
                  <span className="h-2 w-2 rounded-full bg-[oklch(0.75_0.16_150)]"></span>
                </div>
                <div className="h-[420px] overflow-y-auto rounded-lg bg-background">
                  <div className="w-full h-full bg-gradient-to-b from-muted/30 to-muted/50 flex items-center justify-center">
                    <span className="text-muted-foreground text-sm">Category Browse</span>
                  </div>
                </div>
              </div>
              <figcaption className="mt-4 flex items-center justify-between text-sm">
                <span className="font-medium text-foreground">Category</span>
                <span className="text-xs uppercase tracking-wider text-muted-foreground">Product grid</span>
              </figcaption>
            </figure>
          </ScrollReveal>

          <ScrollReveal delay={0.2} variant="scaleUp">
            <figure>
              <div className="rounded-2xl bg-foreground/95 p-2" style={{ boxShadow: 'var(--shadow-mockup)' }}>
              <div className="flex items-center gap-1.5 px-2 py-1.5">
                <span className="h-2 w-2 rounded-full bg-[oklch(0.7_0.18_25)]"></span>
                <span className="h-2 w-2 rounded-full bg-[oklch(0.82_0.16_85)]"></span>
                <span className="h-2 w-2 rounded-full bg-[oklch(0.75_0.16_150)]"></span>
              </div>
              <div className="h-[420px] overflow-y-auto rounded-lg bg-background">
                <div className="w-full h-full bg-gradient-to-b from-muted/30 to-muted/50 flex items-center justify-center">
                  <span className="text-muted-foreground text-sm">Product Detail</span>
                </div>
              </div>
            </div>
            <figcaption className="mt-4 flex items-center justify-between text-sm">
              <span className="font-medium text-foreground">Product</span>
              <span className="text-xs uppercase tracking-wider text-muted-foreground">Detail page</span>
            </figcaption>
            </figure>
          </ScrollReveal>
        </div>

        <ScrollReveal variant="slideUp" delay={0.2} className="mt-12 grid gap-8 md:grid-cols-2">
          <div className="space-y-6">
            <div>
              <h3 className="text-sm uppercase tracking-[0.2em] text-muted-foreground mb-3">Design Strategy</h3>
              <p className="text-base leading-relaxed text-foreground">
                Pairwin needed a complete visual refresh that reflected their premium positioning in the editorial commerce space while maintaining intuitive product discovery flows.
              </p>
            </div>

            <div>
              <h3 className="text-sm uppercase tracking-[0.2em] text-muted-foreground mb-3">Key Changes</h3>
              <ul className="space-y-2 text-base text-foreground/80">
                <li>• Simplified navigation with focus on content</li>
                <li>• Enhanced product imagery and editorial layouts</li>
                <li>• Streamlined checkout experience</li>
              </ul>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="text-sm uppercase tracking-[0.2em] text-muted-foreground mb-3">Results</h3>
              <p className="text-base leading-relaxed text-foreground">
                The redesign led to a 35% increase in average order value and improved customer satisfaction scores across all touchpoints.
              </p>
            </div>

            <div>
              <h3 className="text-sm uppercase tracking-[0.2em] text-muted-foreground mb-3">Impact</h3>
              <p className="text-base leading-relaxed text-foreground">
                Established Pairwin as a design-forward brand in the editorial commerce space, attracting premium customers and collaborators.
              </p>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal variant="slideUp" className="mt-12 p-8 rounded-2xl bg-background/50 border border-border/50">
          <h3 className="text-sm uppercase tracking-[0.2em] text-muted-foreground mb-4">Technology & Tools</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-sm text-foreground">
              <span className="font-medium">Frontend</span>
              <p className="text-muted-foreground text-xs mt-1">Next.js, React</p>
            </div>
            <div className="text-sm text-foreground">
              <span className="font-medium">Styling</span>
              <p className="text-muted-foreground text-xs mt-1">Tailwind CSS</p>
            </div>
            <div className="text-sm text-foreground">
              <span className="font-medium">Commerce</span>
              <p className="text-muted-foreground text-xs mt-1">Shopify</p>
            </div>
            <div className="text-sm text-foreground">
              <span className="font-medium">Analytics</span>
              <p className="text-muted-foreground text-xs mt-1">PostHog</p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
