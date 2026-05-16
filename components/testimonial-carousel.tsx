'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useInView } from 'react-intersection-observer'

interface Testimonial {
  quote: string
  author: string
  role: string
  company: string
}

interface TestimonialCarouselProps {
  testimonials: Testimonial[]
}

export function TestimonialCarousel({ testimonials }: TestimonialCarouselProps) {
  const [current, setCurrent] = useState(0)
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true })

  const goToPrevious = () => {
    setCurrent((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1))
  }

  const goToNext = () => {
    setCurrent((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1))
  }

  return (
    <div
      ref={ref}
      className={`space-y-8 ${inView ? 'opacity-100' : 'opacity-0'} transition-opacity duration-700`}
    >
      <div className="relative p-8 rounded-xl border border-border/40 bg-gradient-to-br from-background/80 via-background to-background/50 min-h-64 flex flex-col justify-between">
        <div>
          <div className="flex gap-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="h-1 w-8 bg-foreground/30 rounded-full"
              ></div>
            ))}
          </div>
          <p className="text-lg text-foreground leading-relaxed mb-6">
            "{testimonials[current].quote}"
          </p>
        </div>

        <div>
          <p className="font-semibold text-foreground">{testimonials[current].author}</p>
          <p className="text-sm text-foreground/60">
            {testimonials[current].role} at {testimonials[current].company}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex gap-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrent(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === current ? 'bg-foreground w-8' : 'bg-foreground/30 w-2 hover:bg-foreground/50'
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>

        <div className="flex gap-2">
          <button
            onClick={goToPrevious}
            className="p-2 rounded-lg border border-border/40 hover:border-border/80 text-foreground/60 hover:text-foreground transition-all duration-300"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={goToNext}
            className="p-2 rounded-lg border border-border/40 hover:border-border/80 text-foreground/60 hover:text-foreground transition-all duration-300"
            aria-label="Next testimonial"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <div className="text-center text-xs text-foreground/50">
        {current + 1} of {testimonials.length}
      </div>
    </div>
  )
}
