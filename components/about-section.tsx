"use client"

import Image from "next/image"
import { AnimatedSection } from "./animated-section"

export function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-32 bg-card overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          {/* Image Side */}
          <AnimatedSection animation="slide-left">
            <div className="relative">
              <div className="aspect-[4/5] relative overflow-hidden rounded-2xl shadow-2xl">
                <Image
                  src="/elegant-spa-treatment-room-with-soft-natural-light.jpg"
                  alt="Xtílo luxury spa interior"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              {/* Decorative element */}
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-accent/30 rounded-full blur-2xl -z-10" />
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-primary/10 rounded-full blur-2xl -z-10" />
            </div>
          </AnimatedSection>

          {/* Text Side */}
          <div className="space-y-8">
            <AnimatedSection animation="fade-up">
              <div className="space-y-4">
                <p className="text-sm font-medium tracking-[0.3em] uppercase text-foreground/50">Our Story</p>
                <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-foreground leading-tight text-balance">
                  The Art of <span className="italic">Timeless</span> Beauty
                </h2>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="fade-up" delay={100}>
              <div className="space-y-6 text-foreground/70 leading-relaxed">
                <p className="text-base sm:text-lg">
                  At Xtílo Beauty Esthetics, we believe true beauty emerges from the harmonious balance of science and
                  artistry. Our approach is rooted in precision, personalization, and an unwavering commitment to
                  excellence.
                </p>
                <p className="text-sm sm:text-base">
                  Each treatment is thoughtfully curated to enhance your natural radiance, delivered in an atmosphere of
                  calm sophistication. We don't follow trends—we set the standard for luxury aesthetic care that honors
                  your unique essence.
                </p>
              </div>
            </AnimatedSection>

            {/* Stats */}
            <AnimatedSection animation="fade-up" delay={200}>
              <div className="grid grid-cols-3 gap-4 sm:gap-8 pt-8 border-t border-border">
                {[
                  { number: "10+", label: "Years Experience" },
                  { number: "5000+", label: "Happy Clients" },
                  { number: "25+", label: "Expert Treatments" },
                ].map((stat, index) => (
                  <div key={stat.label} className="text-center">
                    <p className="font-serif text-2xl sm:text-3xl md:text-4xl font-light text-foreground">
                      {stat.number}
                    </p>
                    <p className="text-xs sm:text-sm text-foreground/50 mt-1 tracking-wide">{stat.label}</p>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  )
}
