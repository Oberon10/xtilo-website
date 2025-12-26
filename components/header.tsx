"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useBooking } from "./booking-context"

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { openBooking } = useBooking()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [isMobileMenuOpen])

  const navLinks = [
    { href: "#about", label: "About" },
    { href: "#services", label: "Services" },
    { href: "#gallery", label: "Gallery" },
    { href: "#testimonials", label: "Testimonials" },
  ]

  const handleNavClick = () => {
    setIsMobileMenuOpen(false)
  }

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        isScrolled ? "bg-background/95 backdrop-blur-md shadow-sm py-2" : "bg-transparent py-4",
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 md:h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center z-50">
            <span className="font-serif text-2xl md:text-3xl font-medium tracking-wide text-foreground">Xtílo</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative text-sm font-medium text-foreground/70 hover:text-foreground transition-colors duration-300 tracking-wide group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-primary group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden lg:block">
            <Button
              onClick={openBooking}
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-2.5 text-sm font-medium tracking-wide transition-all duration-300 hover:scale-105 group"
            >
              <Calendar className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform duration-200" />
              Book Now
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-foreground z-50 relative"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <div className="relative w-6 h-6">
              <span
                className={cn(
                  "absolute left-0 block h-0.5 w-6 bg-current transform transition-all duration-300",
                  isMobileMenuOpen ? "top-3 rotate-45" : "top-1",
                )}
              />
              <span
                className={cn(
                  "absolute left-0 top-3 block h-0.5 w-6 bg-current transition-all duration-300",
                  isMobileMenuOpen ? "opacity-0" : "opacity-100",
                )}
              />
              <span
                className={cn(
                  "absolute left-0 block h-0.5 w-6 bg-current transform transition-all duration-300",
                  isMobileMenuOpen ? "top-3 -rotate-45" : "top-5",
                )}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu - Full Screen Overlay */}
      <div
        className={cn(
          "lg:hidden fixed inset-0 bg-background/98 backdrop-blur-md transition-all duration-500 flex flex-col justify-center items-center",
          isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
        )}
      >
        <nav className="flex flex-col items-center gap-6 mb-8">
          {navLinks.map((link, index) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={handleNavClick}
              className={cn(
                "font-serif text-3xl font-light text-foreground hover:text-primary transition-all duration-300",
                "transform transition-all duration-500",
                isMobileMenuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
              )}
              style={{ transitionDelay: isMobileMenuOpen ? `${index * 75}ms` : "0ms" }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Button
          onClick={() => {
            handleNavClick()
            openBooking()
          }}
          size="lg"
          className={cn(
            "bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-base font-medium tracking-wide",
            "transform transition-all duration-500",
            isMobileMenuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
          )}
          style={{ transitionDelay: isMobileMenuOpen ? "300ms" : "0ms" }}
        >
          <Calendar className="w-5 h-5 mr-2" />
          Book Appointment
        </Button>
      </div>
    </header>
  )
}
