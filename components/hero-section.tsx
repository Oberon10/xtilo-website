"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, ChevronDown } from "lucide-react"
import { useBooking } from "./booking-context"

export function HeroSection() {
  const { openBooking } = useBooking()

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient with subtle animation */}
      <div className="absolute inset-0 bg-gradient-to-br from-secondary via-background to-accent opacity-80" />

      {/* Animated decorative circles */}
      <div
        className="absolute top-1/4 -right-32 w-96 h-96 bg-secondary/50 rounded-full blur-3xl animate-pulse"
        style={{ animationDuration: "4s" }}
      />
      <div
        className="absolute bottom-1/4 -left-32 w-80 h-80 bg-accent/40 rounded-full blur-3xl animate-pulse"
        style={{ animationDuration: "5s", animationDelay: "1s" }}
      />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center pt-20">
        <div className="space-y-6 md:space-y-8">
          {/* Subtitle */}
          <p className="text-xs sm:text-sm md:text-base font-medium tracking-[0.2em] sm:tracking-[0.3em] uppercase text-foreground/60 animate-fade-up opacity-0">
            Luxury Beauty Esthetics
          </p>

          {/* Main Headline */}
          <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-light leading-tight tracking-tight text-foreground animate-fade-up opacity-0 animation-delay-200 text-balance">
            Refined Beauty.
            <br />
            <span className="italic">Elevated</span> Confidence.
          </h1>

          {/* Subheadline */}
          <p className="max-w-2xl mx-auto text-base sm:text-lg md:text-xl text-foreground/70 font-light leading-relaxed animate-fade-up opacity-0 animation-delay-400 text-pretty px-4">
            Luxury esthetic treatments designed for timeless beauty, crafted with precision and care for those who value
            refinement.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-4 animate-fade-up opacity-0 animation-delay-600">
            <Button
              onClick={openBooking}
              size="lg"
              className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 px-6 sm:px-8 py-5 sm:py-6 text-sm sm:text-base font-medium tracking-wide transition-all duration-500 hover:scale-105 group"
            >
              Book Appointment
              <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="w-full sm:w-auto border-foreground/20 text-foreground hover:bg-foreground/5 px-6 sm:px-8 py-5 sm:py-6 text-sm sm:text-base font-medium tracking-wide transition-all duration-500 bg-transparent"
            >
              <a href="#services">Explore Treatments</a>
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a href="#about" className="absolute bottom-8 sm:bottom-12 left-1/2 -translate-x-1/2 group cursor-pointer">
        <div className="flex flex-col items-center gap-2 text-foreground/40 group-hover:text-foreground/60 transition-colors duration-300">
          <span className="text-xs tracking-widest uppercase hidden sm:block">Scroll</span>
          <ChevronDown className="w-5 h-5 animate-bounce" />
        </div>
      </a>
    </section>
  )
}
