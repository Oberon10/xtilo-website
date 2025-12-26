"use client"

import { AnimatedSection } from "./animated-section"

const galleryImages = [
  { src: "/luxury-skincare-products-arranged-elegantly.jpg", alt: "Luxury skincare products" },
  { src: "/serene-spa-treatment-room-with-candles.jpg", alt: "Serene spa treatment room" },
  { src: "/woman-receiving-facial-treatment-relaxed.jpg", alt: "Facial treatment session" },
  { src: "/elegant-spa-interior-design-minimalist.jpg", alt: "Spa interior design" },
  { src: "/luxury-beauty-tools-and-implements-gold.jpg", alt: "Beauty tools and implements" },
  { src: "/peaceful-meditation-corner-spa-zen.jpg", alt: "Meditation corner" },
]

export function GallerySection() {
  return (
    <section id="gallery" className="py-20 md:py-32 bg-card overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimatedSection className="text-center mb-12 md:mb-16">
          <p className="text-sm font-medium tracking-[0.3em] uppercase text-foreground/50 mb-4">@xtilo.esthetics</p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-foreground text-balance">
            Beauty <span className="italic">Inspiration</span>
          </h2>
        </AnimatedSection>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
          {galleryImages.map((image, index) => (
            <AnimatedSection key={index} animation="scale" delay={index * 75}>
              <div className="group relative aspect-square overflow-hidden rounded-xl cursor-pointer">
                <img
                  src={image.src || "/placeholder.svg"}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:rotate-2"
                />
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/40 transition-all duration-500 flex items-center justify-center">
                  <span className="font-serif text-lg sm:text-xl text-primary-foreground opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500">
                    View
                  </span>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
