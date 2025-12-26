"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Calendar } from "lucide-react"
import { AnimatedSection } from "./animated-section"
import { useBooking } from "./booking-context"

export function BookingCta() {
  const { openBooking } = useBooking()

  return (
    <section id="booking" className="py-20 md:py-32 bg-secondary relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
        <AnimatedSection>
          <p className="text-sm font-medium tracking-[0.3em] uppercase text-foreground/50 mb-6">Start Your Journey</p>
        </AnimatedSection>

        <AnimatedSection delay={100}>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-light text-foreground leading-tight mb-6 sm:mb-8 text-balance">
            Begin Your <span className="italic">Xtílo</span> Experience
          </h2>
        </AnimatedSection>

        <AnimatedSection delay={200}>
          <p className="text-base sm:text-lg md:text-xl text-foreground/70 leading-relaxed max-w-2xl mx-auto mb-10 sm:mb-12 text-pretty">
            Schedule your personalized consultation and discover how we can help you achieve your beauty aspirations
            with elegance and precision.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={300} animation="scale">
          <Button
            onClick={openBooking}
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 sm:px-10 py-6 sm:py-7 text-base md:text-lg font-medium tracking-wide transition-all duration-500 hover:scale-105 hover:shadow-xl group"
          >
            <Calendar className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform duration-300" />
            Book Your Appointment
            <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
          </Button>
        </AnimatedSection>
      </div>
    </section>
  )
}
