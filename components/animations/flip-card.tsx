'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { ReactNode } from 'react'

interface FlipCardProps {
  front: ReactNode
  back: ReactNode
  className?: string
}

export function FlipCard({ front, back, className = '' }: FlipCardProps) {
  const [isFlipped, setIsFlipped] = useState(false)

  return (
    <div className={`h-full cursor-pointer perspective ${className}`}>
      <motion.div
        initial={false}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
        onClick={() => setIsFlipped(!isFlipped)}
        style={{
          transformStyle: 'preserve-3d',
        }}
        className="w-full h-full"
      >
        <motion.div
          style={{ backfaceVisibility: 'hidden' }}
          className="w-full h-full"
        >
          {front}
        </motion.div>
        <motion.div
          style={{
            backfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
          }}
          className="w-full h-full"
        >
          {back}
        </motion.div>
      </motion.div>
    </div>
  )
}
