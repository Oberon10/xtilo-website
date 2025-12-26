"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"
import { AnimatedSection } from "./animated-section"

const testimonials = [
  {
    quote:
      "The attention to detail at Xtílo is unmatched. Every visit feels like a transformative experience that leaves me feeling renewed and confident.",
    author: "Alexandra M.",
    title: "Loyal Client",
  },
  {
    quote:
      "I've tried many luxury spas, but Xtílo truly understands the art of personalized beauty care. The results speak for themselves.",
    author: "Victoria L.",
    title: "5-Year Client",
  },
  {
    quote:
      "From the moment you walk in, you know you're somewhere special. The team's expertise and the serene atmosphere create pure magic.",
    author: "Sophia R.",
    title: "Beauty Enthusiast",
  },
]

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext()
    }, 6000)
    return () => clearInterval(timer)
  }, [currentIndex])

  const handlePrevious = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
    setTimeout(() => setIsAnimating(false), 500)
  }

  const handleNext = () => {
    if (isAnimating) return
    setIsAnimating(true)
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    setTimeout(() => setIsAnimating(false), 500)
  }

  return (
    <section id="testimonials" className="py-20 md:py-32 bg-background overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimatedSection className="text-center mb-12 md:mb-16">
          <p className="text-sm font-medium tracking-[0.3em] uppercase text-foreground/50 mb-4">Testimonials</p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-foreground text-balance">
            Client <span className="italic">Stories</span>
          </h2>
        </AnimatedSection>

        {/* Testimonial Carousel */}
        <AnimatedSection animation="fade-up" delay={100}>
          <div className="relative">
            <div className="text-center">
              <Quote className="w-10 h-10 sm:w-12 sm:h-12 mx-auto text-accent mb-6 sm:mb-8 opacity-50" />

              <div className="relative h-56 sm:h-48 md:h-40 overflow-hidden">
                {testimonials.map((testimonial, index) => (
                  <div
                    key={index}
                    className={`absolute inset-0 transition-all duration-700 ease-in-out flex items-center justify-center ${
                      index === currentIndex
                        ? "opacity-100 translate-y-0 scale-100"
                        : index < currentIndex
                          ? "opacity-0 -translate-y-8 scale-95"
                          : "opacity-0 translate-y-8 scale-95"
                    }`}
                  >
                    <blockquote className="font-serif text-lg sm:text-xl md:text-2xl lg:text-3xl font-light text-foreground leading-relaxed text-pretty px-4">
                      "{testimonial.quote}"
                    </blockquote>
                  </div>
                ))}
              </div>

              <div className="mt-6 sm:mt-8 transition-all duration-500">
                <p className="font-medium text-foreground">{testimonials[currentIndex].author}</p>
                <p className="text-sm text-foreground/50 mt-1">{testimonials[currentIndex].title}</p>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-center gap-4 mt-10 sm:mt-12">
              <button
                onClick={handlePrevious}
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-border flex items-center justify-center text-foreground/60 hover:text-foreground hover:border-foreground/40 hover:scale-110 transition-all duration-300"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>

              {/* Dots */}
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      if (!isAnimating) {
                        setIsAnimating(true)
                        setCurrentIndex(index)
                        setTimeout(() => setIsAnimating(false), 500)
                      }
                    }}
                    className={`h-2 rounded-full transition-all duration-500 ${
                      index === currentIndex ? "bg-foreground w-6" : "bg-foreground/30 w-2 hover:bg-foreground/50"
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={handleNext}
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-border flex items-center justify-center text-foreground/60 hover:text-foreground hover:border-foreground/40 hover:scale-110 transition-all duration-300"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
