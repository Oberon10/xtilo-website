"use client"

import { ArrowUpRight } from "lucide-react"
import { AnimatedSection } from "./animated-section"
import { useBooking } from "./booking-context"

const services = [
  {
    id: "signature-facial",
    title: "Advanced Facials",
    description:
      "Customized treatments using cutting-edge technology and premium ingredients for radiant, rejuvenated skin.",
    image: "/luxury-facial-treatment-with-natural-ingredients-s.jpg",
  },
  {
    id: "microneedling",
    title: "Skin Rejuvenation",
    description: "Restore youthful vitality with our signature anti-aging protocols designed to refresh and renew.",
    image: "/skin-rejuvenation-treatment-serene-spa-setting.jpg",
  },
  {
    id: "luxury-massage",
    title: "Body Treatments",
    description: "Indulgent full-body experiences that sculpt, tone, and nourish for complete relaxation.",
    image: "/luxury-body-spa-treatment-massage-oils.jpg",
  },
  {
    id: "botox",
    title: "Aesthetic Enhancements",
    description: "Subtle refinements that enhance your natural features with precision and artistry.",
    image: "/aesthetic-beauty-enhancement-treatment-clinical-lu.jpg",
  },
]

export function ServicesSection() {
  const { openBooking, setSelectedService } = useBooking()

  const handleServiceClick = (serviceId: string) => {
    setSelectedService(serviceId)
    openBooking()
  }

  return (
    <section id="services" className="py-20 md:py-32 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <AnimatedSection className="text-center mb-12 md:mb-24">
          <p className="text-sm font-medium tracking-[0.3em] uppercase text-foreground/50 mb-4">Our Services</p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light text-foreground text-balance">
            Signature <span className="italic">Treatments</span>
          </h2>
        </AnimatedSection>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <AnimatedSection
              key={service.title}
              animation={index % 2 === 0 ? "slide-left" : "slide-right"}
              delay={index * 100}
            >
              <button
                onClick={() => handleServiceClick(service.id)}
                className="group relative w-full text-left bg-card rounded-xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 cursor-pointer"
              >
                {/* Image */}
                <div className="aspect-[4/3] relative overflow-hidden">
                  <img
                    src={service.image || "/placeholder.svg"}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/20 to-transparent" />
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 md:p-8 text-primary-foreground">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-serif text-xl sm:text-2xl md:text-3xl font-light mb-2">{service.title}</h3>
                      <p className="text-xs sm:text-sm md:text-base text-primary-foreground/80 leading-relaxed line-clamp-2">
                        {service.description}
                      </p>
                    </div>
                    <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-primary-foreground/20 flex items-center justify-center transition-all duration-500 group-hover:bg-primary-foreground/30 group-hover:scale-110 group-hover:rotate-12">
                      <ArrowUpRight className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                  </div>
                </div>
              </button>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
