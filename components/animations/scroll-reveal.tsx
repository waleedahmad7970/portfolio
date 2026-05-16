'use client'

import { motion, useInView } from 'framer-motion'
import { ReactNode, useRef } from 'react'

interface ScrollRevealProps {
  children: ReactNode
  className?: string
  delay?: number
  duration?: number
  variant?: 'slideUp' | 'slideDown' | 'slideLeft' | 'slideRight' | 'zoomIn' | 'fadeIn' | 'scaleUp' | 'blurIn'
  once?: boolean
  margin?: string
  amount?: number
}

const variantMap = {
  slideUp: {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
  },
  slideDown: {
    hidden: { opacity: 0, y: -40 },
    visible: { opacity: 1, y: 0 },
  },
  slideLeft: {
    hidden: { opacity: 0, x: -40 },
    visible: { opacity: 1, x: 0 },
  },
  slideRight: {
    hidden: { opacity: 0, x: 40 },
    visible: { opacity: 1, x: 0 },
  },
  zoomIn: {
    hidden: { opacity: 0, scale: 0.85 },
    visible: { opacity: 1, scale: 1 },
  },
  scaleUp: {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    visible: { opacity: 1, scale: 1, y: 0 },
  },
  fadeIn: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
  blurIn: {
    hidden: { opacity: 0, filter: 'blur(10px)' },
    visible: { opacity: 1, filter: 'blur(0px)' },
  },
}

export function ScrollReveal({
  children,
  className = '',
  delay = 0,
  duration = 0.35,
  variant = 'slideUp',
  once = true,
  margin = '-100px',
  amount = 0.2,
}: ScrollRevealProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once, margin, amount })

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={variantMap[variant]}
      transition={{
        duration,
        delay,
        ease: 'easeInOut',
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function StaggeredScrollReveal({
  children,
  className = '',
  staggerDelay = 0.08,
  duration = 0.3,
  variant = 'slideUp',
}: {
  children: ReactNode[]
  className?: string
  staggerDelay?: number
  duration?: number
  variant?: keyof typeof variantMap
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px', amount: 0.2 })

  return (
    <div ref={ref} className={className}>
      {Array.isArray(children) &&
        children.map((child, i) => (
          <motion.div
            key={i}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={variantMap[variant]}
            transition={{
              duration,
              delay: i * staggerDelay,
              ease: 'easeInOut',
            }}
          >
            {child}
          </motion.div>
        ))}
    </div>
  )
}
