'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { Header } from '@/components/header'
import { HeroSection } from '@/components/sections/hero'
import { WorkSection } from '@/components/sections/work'
import { WorkShowcase } from '@/components/sections/work-showcase'
import { CaseStudyLedger } from '@/components/sections/case-study-ledger'
import { CaseStudyPairwin } from '@/components/sections/case-study-pairwin'
import { MagneticButton } from '@/components/animations/magnetic-button'
import { ScrollReveal } from '@/components/animations/scroll-reveal'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <WorkSection />
      <WorkShowcase />
      <CaseStudyLedger />
      <CaseStudyPairwin />
      
      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-border/40 relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            className="absolute w-72 h-72 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full blur-3xl"
            animate={{
              x: [0, 50, 0],
              y: [0, 50, 0],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{ top: '10%', right: '10%' }}
          />
        </div>

        <ScrollReveal className="max-w-4xl mx-auto text-center space-y-8 relative z-10">
          <motion.div className="space-y-4">
            <motion.h2 
              className="text-4xl sm:text-5xl font-display font-semibold text-foreground text-balance"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              Ready to Create Something Great?
            </motion.h2>
            <motion.p 
              className="text-lg text-foreground/70"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Let&apos;s discuss your project and how I can help bring your vision to life.
            </motion.p>
          </motion.div>
          
          <motion.div 
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <MagneticButton
              href="/contact"
              className="bg-foreground text-background rounded-lg px-8 py-4 text-base font-medium"
            >
              Get in Touch
              <ArrowRight size={18} />
            </MagneticButton>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-lg border border-border/40 text-foreground hover:border-border/80 transition-all duration-300 group"
              >
                Learn More About Me
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </motion.div>
        </ScrollReveal>
      </section>
    </main>
  )
}
