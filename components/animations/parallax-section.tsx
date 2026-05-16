'use client'

import { motion, useScroll, useTransform, useSpring } from 'framer-motion'
import { ReactNode, useRef } from 'react'

interface ParallaxSectionProps {
  children: ReactNode
  offset?: number
  className?: string
  speed?: number
  type?: 'vertical' | 'horizontal' | 'opacity' | 'scale'
}

export function ParallexSection({
  children,
  offset = 50,
  className = '',
  speed = 0.5,
  type = 'vertical',
}: ParallaxSectionProps) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  // Spring configuration for smooth parallax
  const springY = useSpring(
    useTransform(scrollYProgress, [0, 1], [0, offset]),
    { stiffness: 100, damping: 30 }
  )
  const springScale = useSpring(
    useTransform(scrollYProgress, [0, 1], [1, 0.95]),
    { stiffness: 100, damping: 30 }
  )
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.3, 1, 1, 0.3])

  const motionStyles = {
    vertical: { y: springY, opacity },
    horizontal: { x: springY, opacity },
    opacity: { opacity },
    scale: { scale: springScale, opacity },
  }

  return (
    <motion.div
      ref={ref}
      style={motionStyles[type]}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function MouseParallax({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  const ref = useRef(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return

    const element = ref.current as HTMLDivElement
    const rect = element.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height

    const moveX = (x - 0.5) * 20
    const moveY = (y - 0.5) * 20

    element.style.transform = `perspective(1000px) rotateY(${moveX}deg) rotateX(${-moveY}deg)`
  }

  const handleMouseLeave = () => {
    if (!ref.current) return
    const element = ref.current as HTMLDivElement
    element.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg)'
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
      transition={{ duration: 0.2 }}
    >
      {children}
    </motion.div>
  )
}
