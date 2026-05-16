'use client'

import { useEffect, useState } from 'react'

export function AboutSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    const element = document.getElementById('about-section')
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" className="border-t border-border/60 py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-6">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">About Me</p>

        <h2
          className="mt-6 text-4xl leading-tight tracking-tight sm:text-5xl md:text-6xl text-balance"
          style={{ fontFamily: 'var(--font-display)', fontWeight: 500 }}
        >
          Designing for the future
        </h2>

        <div id="about-section" className="mt-12 grid gap-8 md:grid-cols-2 md:gap-12">
          <div
            className={`transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '100ms' }}
          >
            <h3 className="text-lg font-semibold mb-4">Experience</h3>
            <p className="text-base leading-relaxed text-muted-foreground mb-4">
              Over a decade of experience designing interfaces for some of the fastest-growing tech companies. I&apos;ve led design initiatives across product, mobile, and platform experiences.
            </p>
            <p className="text-base leading-relaxed text-muted-foreground">
              My focus is on creating intuitive, delightful experiences that scale across millions of users while maintaining design integrity.
            </p>
          </div>

          <div
            className={`transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            <h3 className="text-lg font-semibold mb-4">Approach</h3>
            <p className="text-base leading-relaxed text-muted-foreground mb-4">
              I believe great design starts with understanding the problem deeply. I invest time in research, testing, and iteration to craft solutions that feel inevitable and right.
            </p>
            <p className="text-base leading-relaxed text-muted-foreground">
              Every pixel has purpose. From typography and spacing to interaction and animation, I pay attention to the details that make experiences exceptional.
            </p>
          </div>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-3">
          {[
            { label: 'Years Experience', value: '12+' },
            { label: 'Companies', value: '6+' },
            { label: 'Projects Shipped', value: '50+' },
          ].map((stat) => (
            <div
              key={stat.label}
              className={`rounded-lg border border-border/40 p-6 transition-all duration-700 ${
                isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
              }`}
              style={{ transitionDelay: `${200 + stat.value.charCodeAt(0)}ms` }}
            >
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{stat.label}</p>
              <p
                className="mt-2 text-3xl font-semibold"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {stat.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
