'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

const projectDetails: Record<
  string,
  {
    title: string
    category: string
    role: string
    year: string
    description: string
    challenge: string
    solution: string
    impact: string
    color: string
    image: string
  }
> = {
  '1': {
    title: 'Linear',
    category: 'Product Design',
    role: 'Senior Product Designer',
    year: '2021 - 2023',
    image: 'linear',
    color: 'oklch(0.405 0.268 264)',
    description: 'Redesigning the issue tracking experience for modern development teams.',
    challenge:
      'Linear was facing challenges with scalability and user experience. Teams were struggling with complex workflows and cluttered interfaces. We needed to streamline the product while maintaining power-user functionality.',
    solution:
      'I led a comprehensive redesign focusing on simplicity without sacrificing power. We implemented a new interaction model, improved performance, and created a more intuitive hierarchy. The result was a 40% increase in user engagement.',
    impact:
      'The redesign contributed to Linear growing from 100K to 500K+ users. We improved task completion time by 35% and reduced onboarding time by half.',
  },
  '2': {
    title: 'Stripe',
    category: 'Design Systems',
    role: 'Product Designer',
    year: '2018 - 2021',
    image: 'stripe',
    color: 'oklch(0.337 0.142 255)',
    description: 'Building comprehensive design systems and component libraries for payments.',
    challenge:
      'Stripe&apos;s product ecosystem was growing rapidly with inconsistent design patterns across different products. We needed a unified design system to scale design and development.',
    solution:
      'I architected a comprehensive design system with 150+ components, detailed documentation, and guidelines. This enabled designers and engineers to ship faster while maintaining visual consistency.',
    impact:
      'The design system reduced design-to-implementation time by 50% and enabled smaller teams to maintain visual consistency. We achieved 10x faster feature shipping.',
  },
  '3': {
    title: 'Vercel',
    category: 'Platform Design',
    role: 'Senior Designer',
    year: '2023 - Present',
    image: 'vercel',
    color: 'oklch(0.145 0 0)',
    description: 'Designing the next generation of web deployment and edge computing platforms.',
    challenge:
      'The platform was becoming increasingly complex with new features and capabilities. We needed to make advanced features accessible to developers of all skill levels.',
    solution:
      'I designed a new onboarding and dashboard experience that makes complex concepts understandable. We created visualizations for edge networks and deployment flows that were previously hard to understand.',
    impact:
      'New users complete onboarding 3x faster. Platform adoption of new features increased by 60% within the first quarter of launch.',
  },
}

export function WorkDetail({ id }: { id: string }) {
  const [isLoaded, setIsLoaded] = useState(false)
  const project = projectDetails[id]

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Project not found</h1>
          <Link href="/#work" className="text-foreground underline">
            Back to work
          </Link>
        </div>
      </div>
    )
  }

  return (
    <article className="min-h-screen">
      {/* Hero */}
      <section
        className={`relative min-h-96 flex items-center justify-center overflow-hidden py-32 px-6 transition-opacity duration-700 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ backgroundColor: project.color }}
      >
        <div className="max-w-4xl text-center text-white">
          <p className="text-sm uppercase tracking-[0.2em] opacity-80 mb-6">{project.category}</p>
          <h1
            className="text-5xl sm:text-6xl md:text-7xl leading-tight font-bold text-balance mb-6"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {project.title}
          </h1>
        </div>
      </section>

      {/* Content */}
      <div className="mx-auto max-w-4xl px-6 py-20">
        {/* Back Link */}
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 text-sm font-medium text-foreground mb-12 transition-colors hover:text-muted-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to work
        </Link>

        {/* Project Info */}
        <div className="grid gap-12 md:grid-cols-3 mb-20 pb-20 border-b border-border/40">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">Role</p>
            <p className="text-lg font-medium">{project.role}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">Year</p>
            <p className="text-lg font-medium">{project.year}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">Category</p>
            <p className="text-lg font-medium">{project.category}</p>
          </div>
        </div>

        {/* Sections */}
        {[
          { title: 'The Challenge', content: project.challenge },
          { title: 'The Solution', content: project.solution },
          { title: 'The Impact', content: project.impact },
        ].map((section, index) => (
          <div
            key={section.title}
            className={`mb-16 transition-all duration-700 ${
              isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: `${200 + index * 100}ms` }}
          >
            <h2
              className="text-3xl leading-tight tracking-tight sm:text-4xl mb-6 text-balance"
              style={{ fontFamily: 'var(--font-display)', fontWeight: 500 }}
            >
              {section.title}
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground max-w-3xl">{section.content}</p>
          </div>
        ))}
      </div>

      {/* Related Projects */}
      <section className="border-t border-border/60 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2
            className="text-3xl leading-tight tracking-tight sm:text-4xl mb-12"
            style={{ fontFamily: 'var(--font-display)', fontWeight: 500 }}
          >
            More Projects
          </h2>

          <div className="grid gap-12 sm:grid-cols-2 md:grid-cols-3">
            {Object.entries(projectDetails)
              .filter(([key]) => key !== id)
              .map(([key, proj]) => (
                <Link
                  key={key}
                  href={`/work/${key}`}
                  className="group rounded-lg border border-border/40 overflow-hidden hover:border-border transition-all hover:shadow-lg"
                >
                  <div
                    className="aspect-square flex items-center justify-center bg-muted/50 transition-transform group-hover:scale-105"
                    style={{ backgroundColor: proj.color }}
                  >
                    <div className="text-white/80 text-center">
                      <div
                        className="text-2xl font-bold mb-2"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {proj.title}
                      </div>
                      <p className="text-white/60 text-sm">{proj.category}</p>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-semibold mb-2">{proj.title}</h3>
                    <p className="text-sm text-muted-foreground">{proj.year}</p>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </article>
  )
}
