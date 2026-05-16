'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { AnimatedText } from '@/components/animations/animated-text'
import { MagneticButton } from '@/components/animations/magnetic-button'
import { GlowingText } from '@/components/animations/animated-gradient'

export function HeroSection() {
  const [isLoaded, setIsLoaded] = useState(false)
  const ref = useRef(null)
  const { scrollYProgress } = useScroll()
  const opacity = useTransform(scrollYProgress, [0, 0.3], [1, 0.3])
  const scale = useTransform(scrollYProgress, [0, 0.3], [1, 0.95])

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <motion.section
      id="top"
      ref={ref}
      style={{ opacity, scale }}
      className="relative overflow-hidden gradient-hero min-h-screen flex items-center"
    >
      {/* Animated background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{ top: '-10%', left: '-10%' }}
        />
        <motion.div
          className="absolute w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"
          animate={{
            x: [0, -100, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{ bottom: '-10%', right: '-10%' }}
        />
      </div>

      <div className="mx-auto max-w-6xl px-6 pb-24 pt-32 sm:pt-40 md:pb-32 relative z-10 w-full">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border/40 bg-card/50 backdrop-blur-sm"
        >
          <span className="w-2 h-2 rounded-full bg-accent"></span>
          <span className="text-xs uppercase tracking-[0.15em] text-muted-foreground font-medium">
            Independent Designer · Based in Lisbon
          </span>
        </motion.div>

        {/* Main heading with character reveal */}
        <motion.h1
          className="mt-12 max-w-4xl text-6xl sm:text-7xl md:text-8xl leading-[1.1] tracking-tight text-balance font-display font-semibold"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="block"
          >
            Interfaces that feel
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="block"
          >
            <GlowingText>inevitable</GlowingText>
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="block italic text-muted-foreground"
          >
            — from first sketch to last pixel.
          </motion.span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-10 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl"
        >
          I craft elegant, thoughtful digital experiences. Currently partnering with founders and teams to design products that matter. Specializing in interfaces, interaction design, and design systems.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-14 flex flex-col sm:flex-row items-start gap-4 sm:items-center"
        >
          <MagneticButton
            href="#work"
            className="bg-foreground text-background hover:bg-foreground/90 rounded-lg px-8 py-4 text-sm font-semibold"
          >
            Explore my work
            <span className="ml-2">→</span>
          </MagneticButton>
          <motion.div
            whileHover={{ x: 6 }}
            whileTap={{ scale: 0.98 }}
          >
            <Link
              href="/contact"
              className="text-sm font-semibold text-foreground border-b-2 border-foreground/20 transition-all hover:border-foreground/80 pb-1"
            >
              Let&apos;s work together
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <svg
          className="w-6 h-6 text-foreground/50"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </motion.div>
    </motion.section>
  )
}
