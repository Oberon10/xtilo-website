import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { ServicesSection } from "@/components/services-section"
import { SignatureSection } from "@/components/signature-section"
import { GallerySection } from "@/components/gallery-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { BookingCta } from "@/components/booking-cta"
import { Footer } from "@/components/footer"
import { BookingProvider } from "@/components/booking-context"
import { BookingPopup } from "@/components/booking-popup"

export default function Home() {
  return (
    <BookingProvider>
      <main className="min-h-screen">
        <Header />
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <SignatureSection />
        <GallerySection />
        <TestimonialsSection />
        <BookingCta />
        <Footer />
        <BookingPopup />
      </main>
    </BookingProvider>
  )
}
