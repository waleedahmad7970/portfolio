'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface AnimatedGradientProps {
  children: ReactNode
  className?: string
  colors?: string[]
}

export function AnimatedGradient({
  children,
  className = '',
  colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4'],
}: AnimatedGradientProps) {
  const gradientVariants = {
    animate: {
      backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
      transition: {
        duration: 8,
        ease: 'easeInOut',
        repeat: Infinity,
      },
    },
  }

  return (
    <motion.div
      variants={gradientVariants}
      animate="animate"
      style={{
        background: `linear-gradient(135deg, ${colors.join(', ')})`,
        backgroundSize: '200% 200%',
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function GlowingText({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <motion.span
      className={`relative inline-block ${className}`}
      animate={{
        textShadow: [
          '0 0 10px rgba(255, 107, 107, 0.5)',
          '0 0 20px rgba(78, 205, 196, 0.5)',
          '0 0 10px rgba(255, 107, 107, 0.5)',
        ],
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      {children}
    </motion.span>
  )
}
