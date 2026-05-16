'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Mail, Linkedin, Twitter } from 'lucide-react'

export function ContactSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    const element = document.getElementById('contact-section')
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  return (
    <section id="contact" className="border-t border-border/60 py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-6">
        <div id="contact-section" className="text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Get in Touch</p>

          <h2
            className={`mt-6 text-4xl leading-tight tracking-tight sm:text-5xl md:text-6xl text-balance transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ fontFamily: 'var(--font-display)', fontWeight: 500 }}
          >
            Let&apos;s work together
          </h2>

          <p
            className={`mt-8 max-w-2xl mx-auto text-lg leading-relaxed text-muted-foreground transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: '100ms' }}
          >
            I&apos;m always interested in hearing about new projects and opportunities to work with great teams.
          </p>

          <div
            className={`mt-12 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-center transition-all duration-700 ${
              isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}
            style={{ transitionDelay: '200ms' }}
          >
            <Link
              href="mailto:hello@ayladesign.com"
              className="inline-flex items-center gap-3 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-all hover:gap-4 hover:pr-5"
            >
              <Mail className="h-4 w-4" />
              Send me an email
            </Link>

            <Link
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-foreground underline decoration-2 underline-offset-4 transition-colors hover:text-muted-foreground"
            >
              LinkedIn
              <span>→</span>
            </Link>
          </div>
        </div>

        {/* Social Links */}
        <div
          className={`mt-20 flex items-center justify-center gap-6 pt-12 border-t border-border/40 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ transitionDelay: '300ms' }}
        >
          {[
            { icon: Mail, href: 'mailto:hello@ayladesign.com', label: 'Email' },
            { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
            { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
          ].map((social) => {
            const Icon = social.icon
            return (
              <Link
                key={social.label}
                href={social.href}
                target={social.href.startsWith('http') ? '_blank' : undefined}
                rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="rounded-full p-3 text-muted-foreground transition-all hover:bg-muted hover:text-foreground"
                aria-label={social.label}
              >
                <Icon className="h-5 w-5" />
              </Link>
            )
          })}
        </div>

        {/* Footer */}
        <div className="mt-12 flex items-center justify-between gap-4 border-t border-border/40 pt-8 text-xs text-muted-foreground">
          <p>© 2024 Ayla Mercer. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="#" className="transition-colors hover:text-foreground">
              Privacy
            </Link>
            <Link href="#" className="transition-colors hover:text-foreground">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
