'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface AnimatedTextProps {
  children: string | ReactNode
  className?: string
  delay?: number
  staggerChildren?: boolean
  variant?: 'slideUp' | 'fadeIn' | 'characterReveal' | 'shimmer'
}

const variants = {
  slideUp: {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
  },
  fadeIn: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
  characterReveal: {
    hidden: { opacity: 0, rotateX: 90, y: 20 },
    visible: { opacity: 1, rotateX: 0, y: 0 },
  },
  shimmer: {
    hidden: { backgroundPosition: '200% center' },
    visible: { backgroundPosition: '-200% center' },
  },
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0,
    },
  },
}

export function AnimatedText({
  children,
  className = '',
  delay = 0,
  staggerChildren = false,
  variant = 'slideUp',
}: AnimatedTextProps) {
  if (typeof children !== 'string') {
    return (
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={variants[variant]}
        transition={{ duration: 0.8, delay, ease: 'easeOut' }}
        className={className}
      >
        {children}
      </motion.div>
    )
  }

  if (!staggerChildren) {
    return (
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        variants={variants[variant]}
        transition={{ duration: 0.8, delay, ease: 'easeOut' }}
        className={className}
      >
        {children}
      </motion.div>
    )
  }

  const words = children.split(' ')

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
      variants={containerVariants}
      className={className}
    >
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          variants={variants[variant]}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="inline-block mr-2"
        >
          {word}
        </motion.span>
      ))}
    </motion.div>
  )
}
