'use client'

import { motion } from 'framer-motion'
import { Header } from '@/components/header'
import { StatCounter } from '@/components/stat-counter'
import { TimelineCard } from '@/components/timeline-card'
import { SkillCard } from '@/components/skill-card'
import { CompanyCard } from '@/components/company-card'
import { TestimonialCarousel } from '@/components/testimonial-carousel'
import { ScrollReveal, StaggeredScrollReveal } from '@/components/animations/scroll-reveal'
import { PageTransition } from '@/components/animations/page-transition'
import { useInView } from 'react-intersection-observer'

const testimonials = [
  {
    quote: "Ayla transformed our design system and made it approachable for the entire team. Her attention to detail and user-focused approach elevated our product significantly.",
    author: "Sarah Anderson",
    role: "Product Director",
    company: "Stripe"
  },
  {
    quote: "Working with Ayla was a game-changer. She didn't just create beautiful interfaces—she solved complex user problems with elegance and clarity.",
    author: "Marcus Chen",
    role: "Engineering Lead",
    company: "Vercel"
  },
  {
    quote: "Ayla's design work on our dashboard reduced support tickets by 40% just through improved usability. She's a true product designer at heart.",
    author: "Emma Rodriguez",
    role: "CEO",
    company: "Ledger"
  },
]

const experiences = [
  {
    year: "2021",
    title: "Lead Product Designer",
    description: "Led the design of core features for a fintech platform serving 2M+ users. Established design system and mentored 3 junior designers.",
    company: "Ledger"
  },
  {
    year: "2019",
    title: "Product Designer",
    description: "Designed payment flows and onboarding experiences for merchants. Increased conversion rates by 34%.",
    company: "Stripe"
  },
  {
    year: "2017",
    title: "UI/UX Designer",
    description: "Built responsive interfaces and design components. Started as freelancer, grew to full-time role.",
    company: "Freelance"
  }
]

const skillCategories = [
  {
    title: "Design Tools",
    skills: ["Figma", "Framer", "Adobe XD", "Sketch", "Prototyping"],
    icon: "🎨"
  },
  {
    title: "Specializations",
    skills: ["User Research", "Wireframing", "Prototyping", "Design Systems", "Accessibility"],
    icon: "✨"
  },
  {
    title: "Front-end",
    skills: ["React", "TypeScript", "Tailwind CSS", "HTML/CSS", "JavaScript"],
    icon: "⚙️"
  },
  {
    title: "Soft Skills",
    skills: ["Communication", "Mentoring", "Problem Solving", "Collaboration", "Leadership"],
    icon: "🤝"
  }
]

const companies = [
  {
    name: "Ledger",
    role: "Lead Product Designer",
    period: "2021 - Present",
    description: "Leading design initiatives for the world's most trusted crypto wallet, impacting millions of users globally.",
    achievements: [
      "Designed and shipped 12+ major features affecting 50M+ users",
      "Established and maintained design system used across 3 teams",
      "Improved user satisfaction scores from 7.2 to 8.9/10",
      "Mentored 4 junior designers and conducted 50+ design reviews"
    ]
  },
  {
    name: "Stripe",
    role: "Product Designer",
    period: "2019 - 2021",
    description: "Designed payment infrastructure and merchant tools for Stripe's ecosystem of creators and businesses.",
    achievements: [
      "Redesigned payment flow increasing conversion by 34%",
      "Built responsive dashboard used by 500K+ businesses",
      "Collaborated with engineers on 6+ product launches",
      "Won internal design award for payment experience redesign"
    ]
  },
  {
    name: "Freelance",
    role: "UI/UX Designer",
    period: "2017 - 2019",
    description: "Worked with early-stage startups and established companies on product design and brand identity.",
    achievements: [
      "Completed 20+ design projects for various clients",
      "Increased average client retention to 85%",
      "Built strong reputation in startup community",
      "Designed award-winning e-commerce platform"
    ]
  }
]

export default function AboutPage() {
  return (
    <PageTransition>
      <main className="min-h-screen bg-background">
        <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="max-w-4xl mx-auto">
          <div className="space-y-6">
            <h1 className="text-5xl sm:text-6xl font-display font-semibold text-foreground text-balance">
              About Me
            </h1>
            <p className="text-xl text-foreground/70 leading-relaxed max-w-2xl">
              I&apos;m a product designer based in Lisbon with 6+ years of experience creating interfaces that feel inevitable. I specialize in designing systems and experiences for complex problems at scale.
            </p>
          </div>
        </ScrollReveal>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-border/40">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              <motion.div whileHover={{ scale: 1.05 }} transition={{ type: 'spring', stiffness: 400 }}>
                <StatCounter value={6} label="Years Experience" suffix="+" />
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} transition={{ type: 'spring', stiffness: 400 }}>
                <StatCounter value={50} label="Projects Completed" suffix="+" />
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} transition={{ type: 'spring', stiffness: 400 }}>
                <StatCounter value={15} label="Design Awards" suffix="+" />
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} transition={{ type: 'spring', stiffness: 400 }}>
                <StatCounter value={100} label="Happy Clients" suffix="%" />
              </motion.div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-display font-semibold text-foreground mb-16">Experience</h2>
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <TimelineCard
                key={index}
                year={exp.year}
                title={exp.title}
                description={exp.description}
                company={exp.company}
                isLeft={index % 2 === 0}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Companies Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-border/40">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-display font-semibold text-foreground mb-4">Where I&apos;ve Worked</h2>
          <p className="text-foreground/60 mb-12 max-w-2xl">
            I&apos;ve been fortunate to work with amazing teams at some of the world&apos;s most innovative companies.
          </p>
          <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-1">
            {companies.map((company, index) => (
              <CompanyCard key={index} {...company} />
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-display font-semibold text-foreground mb-12">Skills & Expertise</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {skillCategories.map((category, index) => (
              <SkillCard key={index} {...category} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-border/40">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-display font-semibold text-foreground mb-4">Testimonials</h2>
          <p className="text-foreground/60 mb-12">
            What clients and colleagues have to say about working together.
          </p>
          <TestimonialCarousel testimonials={testimonials} />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-4xl font-display font-semibold text-foreground">Let&apos;s Work Together</h2>
          <p className="text-lg text-foreground/70">
            I&apos;m always interested in hearing about new projects and opportunities.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-foreground text-background font-medium hover:opacity-90 transition-all duration-300"
          >
            Get in Touch
          </a>
        </div>
      </section>
      </main>
    </PageTransition>
  )
}
