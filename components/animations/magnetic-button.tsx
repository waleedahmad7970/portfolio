'use client'

import { motion } from 'framer-motion'
import { ReactNode, useRef, useState } from 'react'

interface MagneticButtonProps {
  children: ReactNode
  className?: string
  onClick?: () => void
  href?: string
  magnetDistance?: number
  disabled?: boolean
}

export function MagneticButton({
  children,
  className = '',
  onClick,
  href,
  magnetDistance = 40,
  disabled = false,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return

    const rect = ref.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2

    const distX = e.clientX - centerX
    const distY = e.clientY - centerY
    const distance = Math.sqrt(distX * distX + distY * distY)

    if (distance < magnetDistance) {
      setPosition({
        x: (distX * 0.3),
        y: (distY * 0.3),
      })
    }
  }

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 })
  }

  const Component = href ? 'a' : 'button'

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={disabled ? className : ''}
    >
      <motion.div
        animate={{ x: position.x, y: position.y }}
        transition={{ type: 'spring', stiffness: 150, damping: 15 }}
      >
        <Component
          href={href}
          onClick={onClick}
          disabled={disabled}
          className={`
            relative inline-flex items-center gap-2 px-6 py-3 rounded-lg
            font-medium transition-all duration-300 overflow-hidden
            ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
            ${className}
          `}
        >
          <motion.span
            className="absolute inset-0 bg-white/10 opacity-0"
            whileHover={{ opacity: 1 }}
          />
          <motion.span
            className="relative z-10 flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
          >
            {children}
          </motion.span>
        </Component>
      </motion.div>
    </motion.div>
  )
}
