'use client'

import { motion } from 'framer-motion'
import { Header } from '@/components/header'
import { ContactForm } from '@/components/contact-form'
import { Mail, MapPin, Phone, Linkedin, Twitter, Github } from 'lucide-react'
import { ScrollReveal } from '@/components/animations/scroll-reveal'
import { PageTransition } from '@/components/animations/page-transition'
import { MagneticButton } from '@/components/animations/magnetic-button'
import { useInView } from 'react-intersection-observer'

const contactMethods = [
  {
    icon: Mail,
    label: "Email",
    value: "hello@ayladesigns.com",
    href: "mailto:hello@ayladesigns.com",
    description: "I typically respond within 24 hours"
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+351 (910) 123-456",
    href: "tel:+351910123456",
    description: "Available for calls Mon-Fri, 9AM-5PM GMT"
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Lisbon, Portugal",
    href: "https://maps.google.com",
    description: "Open to remote and in-person meetings"
  }
]

const socialLinks = [
  {
    label: "LinkedIn",
    icon: Linkedin,
    href: "https://linkedin.com",
    color: "hover:text-blue-500"
  },
  {
    label: "Twitter",
    icon: Twitter,
    href: "https://twitter.com",
    color: "hover:text-sky-500"
  },
  {
    label: "GitHub",
    icon: Github,
    href: "https://github.com",
    color: "hover:text-gray-700 dark:hover:text-gray-300"
  }
]

export default function ContactPage() {
  const { ref: heroRef, inView: heroInView } = useInView({ threshold: 0.3, triggerOnce: true })
  const { ref: formRef, inView: formInView } = useInView({ threshold: 0.3, triggerOnce: true })

  return (
    <PageTransition>
      <main className="min-h-screen bg-background">
        <Header />

        {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8 border-b border-border/40">
        <ScrollReveal className="max-w-4xl mx-auto">
          <div className="space-y-6">
            <h1 className="text-5xl sm:text-6xl font-display font-semibold text-foreground text-balance">
              Get in Touch
            </h1>
            <p className="text-xl text-foreground/70 leading-relaxed max-w-2xl">
              I&apos;d love to hear about your project or opportunity. Whether you have a quick question or want to discuss a collaboration, feel free to reach out.
            </p>
          </div>
        </ScrollReveal>
      </section>

      {/* Contact Methods */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid gap-8 md:grid-cols-3">
            {contactMethods.map((method, index) => {
              const Icon = method.icon
              const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })

              return (
                <a
                  key={index}
                  ref={ref}
                  href={method.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-8 rounded-xl border border-border/40 bg-gradient-to-br from-background/80 to-background hover:border-border/80 transition-all duration-300 group ${
                    inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  } transition-all duration-700`}
                >
                  <Icon size={32} className="text-foreground/60 group-hover:text-foreground transition-colors mb-4" />
                  <h3 className="font-semibold text-foreground mb-1">{method.label}</h3>
                  <p className="text-lg font-display text-foreground mb-3 group-hover:text-foreground/90 transition-colors">
                    {method.value}
                  </p>
                  <p className="text-sm text-foreground/60">{method.description}</p>
                </a>
              )
            })}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-border/40">
        <ScrollReveal className="max-w-2xl mx-auto">
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-display font-semibold text-foreground mb-2">Send Me a Message</h2>
              <p className="text-foreground/60">Fill out the form below and I&apos;ll get back to you as soon as possible.</p>
            </div>
            <ContactForm />
          </div>
        </ScrollReveal>
      </section>

      {/* Social Links Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-border/40">
        <div className="max-w-4xl mx-auto">
          <div className="text-center space-y-8">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Or Connect on Social Media</h3>
              <p className="text-foreground/60">Follow for design insights and project updates</p>
            </div>
            <div className="flex justify-center gap-6">
              {socialLinks.map((social, index) => {
                const Icon = social.icon
                const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })

                return (
                  <a
                    key={index}
                    ref={ref}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className={`p-4 rounded-lg border border-border/40 text-foreground/60 transition-all duration-300 group hover:border-border/80 ${
                      social.color
                    } ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'} transition-all duration-500`}
                  >
                    <Icon size={24} />
                  </a>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-display font-semibold text-foreground mb-12 text-center">Frequently Asked Questions</h2>
          <div className="space-y-4 max-w-2xl mx-auto">
            {[
              {
                q: "What's your typical response time?",
                a: "I aim to respond to all inquiries within 24 hours during business days. For urgent matters, you can call me during working hours."
              },
              {
                q: "Do you offer freelance projects?",
                a: "Yes, I take on select freelance projects alongside my full-time work. I focus on projects that align with my expertise and interests."
              },
              {
                q: "What's your design process?",
                a: "I start with research and discovery, move to wireframing and prototyping, then iterate based on user feedback and testing."
              },
              {
                q: "Are you available for mentoring?",
                a: "I mentor a limited number of designers. I provide guidance on design systems, career development, and portfolio reviews."
              }
            ].map((faq, index) => {
              const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })

              return (
                <div
                  key={index}
                  ref={ref}
                  className={`p-6 rounded-lg border border-border/40 bg-gradient-to-br from-background/50 to-background/30 group hover:border-border/80 transition-all duration-300 ${
                    inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  } transition-all duration-700`}
                >
                  <h3 className="font-semibold text-foreground group-hover:text-foreground/90 mb-2">{faq.q}</h3>
                  <p className="text-sm text-foreground/70 group-hover:text-foreground/80 transition-colors">{faq.a}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>
      </main>
    </PageTransition>
  )
}
