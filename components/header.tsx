'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export function Header() {
  const pathname = usePathname()

  const isActive = (path: string) => pathname === path

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-foreground text-background text-sm font-semibold">
            A
          </span>
          <span className="text-base font-medium tracking-tight" style={{ fontFamily: 'var(--font-display)' }}>
            Ayla Mercer
          </span>
        </Link>

        <div className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
          <Link
            href="/#work"
            className={`transition-colors hover:text-foreground ${pathname === '/' ? 'text-foreground font-medium' : ''}`}
          >
            Work
          </Link>
          <Link
            href="/about"
            className={`transition-colors hover:text-foreground ${isActive('/about') ? 'text-foreground font-medium' : ''}`}
          >
            About
          </Link>
          <Link
            href="/contact"
            className={`transition-colors hover:text-foreground ${isActive('/contact') ? 'text-foreground font-medium' : ''}`}
          >
            Contact
          </Link>
        </div>

        <Link
          href="/contact"
          className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-xs font-medium text-background transition-opacity hover:opacity-90"
        >
          Available for work
          <span className="h-1.5 w-1.5 rounded-full bg-[oklch(0.78_0.18_150)]"></span>
        </Link>
      </nav>
    </header>
  )
}
