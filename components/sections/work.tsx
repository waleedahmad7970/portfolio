'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { motion } from 'framer-motion'

const projects = [
  {
    id: 1,
    title: 'Linear',
    category: 'Product Design',
    description: 'Redesigning the issue tracking experience for modern development teams. Focused on simplicity and performance for engineering teams.',
    role: 'Senior Product Designer',
    year: '2021 - 2023',
    image: 'linear',
    color: 'oklch(0.405 0.268 264)',
    impact: 'Reduced task creation time by 40%',
  },
  {
    id: 2,
    title: 'Stripe',
    category: 'Design Systems',
    description: 'Building comprehensive design systems and component libraries. Created scalable patterns for payments infrastructure.',
    role: 'Product Designer',
    year: '2018 - 2021',
    image: 'stripe',
    color: 'oklch(0.337 0.142 255)',
    impact: '200+ components in design system',
  },
  {
    id: 3,
    title: 'Vercel',
    category: 'Platform Design',
    description: 'Designing next-generation web deployment and edge computing platforms. Built intuitive experiences for developers.',
    role: 'Senior Designer',
    year: '2023 - Present',
    image: 'vercel',
    color: 'oklch(0.145 0 0)',
    impact: 'Shipped 5+ major features',
  },
]

export function WorkSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isTransitioning, setIsTransitioning] = useState(false)

  const goToSlide = (index: number) => {
    if (!isTransitioning) {
      setIsTransitioning(true)
      setCurrentIndex(index)
      setTimeout(() => setIsTransitioning(false), 500)
    }
  }

  const goToPrevious = () => {
    goToSlide((currentIndex - 1 + projects.length) % projects.length)
  }

  const goToNext = () => {
    goToSlide((currentIndex + 1) % projects.length)
  }

  const currentProject = projects[currentIndex]

  return (
    <section id="work" className="border-t border-border/40 py-24 md:py-40">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div 
          className="mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border/40 bg-card/50 backdrop-blur-sm mb-8">
            <span className="w-2 h-2 rounded-full bg-accent"></span>
            <span className="text-xs uppercase tracking-[0.15em] text-muted-foreground font-medium">Featured Work</span>
          </div>
          <h2
            className="text-5xl sm:text-6xl md:text-7xl leading-[1.1] tracking-tight text-balance"
            style={{ fontFamily: 'var(--font-display)', fontWeight: 600 }}
          >
            Selected Projects
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">
          {/* Slider Container */}
          <div className="flex items-center justify-center">
            <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-muted/50 border border-border/40">
              {/* Project Preview */}
              <div
                className={`absolute inset-0 transition-all duration-500 ${
                  isTransitioning ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
                }`}
                style={{ backgroundColor: currentProject.color }}
              >
                <div className="flex items-center justify-center h-full text-white/80 text-center px-8">
                  <div>
                    <div className="text-5xl font-bold mb-4" style={{ fontFamily: 'var(--font-display)' }}>
                      {currentProject.title}
                    </div>
                    <p className="text-white/60">{currentProject.category}</p>
                  </div>
                </div>
              </div>

              {/* Navigation Arrows */}
              <button
                onClick={goToPrevious}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-10 rounded-full bg-background/80 p-2 text-foreground transition-all hover:bg-background hover:scale-110"
                aria-label="Previous project"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={goToNext}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-10 rounded-full bg-background/80 p-2 text-foreground transition-all hover:bg-background hover:scale-110"
                aria-label="Next project"
              >
                <ChevronRight className="h-5 w-5" />
              </button>

              {/* Slide Indicators */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                {projects.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`h-2 rounded-full transition-all ${
                      index === currentIndex ? 'w-6 bg-background' : 'w-2 bg-background/40'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Project Details */}
          <motion.div className="flex flex-col justify-center gap-10">
            <motion.div 
              key={currentIndex}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-6"
            >
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border/30 bg-muted/30">
                  <span className="text-xs uppercase tracking-[0.1em] text-muted-foreground font-medium">{currentProject.year}</span>
                </div>
                <h3
                  className="text-4xl sm:text-5xl leading-[1.1] tracking-tight"
                  style={{ fontFamily: 'var(--font-display)', fontWeight: 600 }}
                >
                  {currentProject.title}
                </h3>
                <p className="text-sm font-medium text-muted-foreground">{currentProject.role}</p>
              </div>

              <div className="pt-4 border-t border-border/30 space-y-4">
                <p className="text-lg leading-relaxed text-muted-foreground">
                  {currentProject.description}
                </p>
                <div className="flex items-center gap-3 pt-2">
                  <div className="w-1 h-6 bg-accent rounded-full"></div>
                  <span className="text-sm font-semibold text-foreground">{currentProject.impact}</span>
                </div>
              </div>
            </motion.div>

              <motion.div 
                className="flex gap-4 pt-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.4 }}
              >
                <Link
                  href={`/work/${currentProject.id}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-foreground/5 border border-border/30 text-sm font-semibold text-foreground hover:border-border/60 transition-all hover:bg-foreground/10"
                >
                  View case study
                  <span className="ml-1">→</span>
                </Link>
              </motion.div>
            </motion.div>
        </div>

        {/* Slide Counter */}
        <div className="mt-12 flex items-center gap-4 text-sm text-muted-foreground">
          <span className="font-medium text-foreground">{String(currentIndex + 1).padStart(2, '0')}</span>
          <div className="h-px w-8 bg-border" />
          <span>{String(projects.length).padStart(2, '0')}</span>
        </div>
      </div>
    </section>
  )
}
