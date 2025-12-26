"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { X, Clock, DollarSign, ArrowRight, Check, Sparkles, Calendar, ChevronLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useBooking } from "./booking-context"
import { cn } from "@/lib/utils"

const serviceCategories = [
  {
    name: "Facial Treatments",
    services: [
      {
        id: "signature-facial",
        name: "Signature Glow Facial",
        duration: "75 min",
        price: "$185",
        description:
          "Our most requested treatment combining deep cleansing, exfoliation, and hydration for radiant skin.",
        popular: true,
      },
      {
        id: "anti-aging",
        name: "Anti-Aging Rejuvenation",
        duration: "90 min",
        price: "$245",
        description: "Advanced treatment targeting fine lines and wrinkles with premium peptides and retinol therapy.",
      },
      {
        id: "hydrafacial",
        name: "HydraFacial MD",
        duration: "60 min",
        price: "$199",
        description: "Patented technology for deep cleansing, extraction, and hydration in one treatment.",
      },
      {
        id: "express-facial",
        name: "Express Refresh",
        duration: "30 min",
        price: "$95",
        description: "Quick refresh facial perfect for busy schedules without compromising results.",
      },
    ],
  },
  {
    name: "Skin Rejuvenation",
    services: [
      {
        id: "microneedling",
        name: "Microneedling Therapy",
        duration: "60 min",
        price: "$350",
        description: "Collagen induction therapy for improved skin texture, tone, and elasticity.",
        popular: true,
      },
      {
        id: "chemical-peel",
        name: "Professional Chemical Peel",
        duration: "45 min",
        price: "$175",
        description: "Customized peel treatment for cell turnover and brighter, smoother skin.",
      },
      {
        id: "led-therapy",
        name: "LED Light Therapy",
        duration: "30 min",
        price: "$85",
        description: "Non-invasive light therapy for acne, anti-aging, and skin healing.",
      },
    ],
  },
  {
    name: "Body Treatments",
    services: [
      {
        id: "body-contouring",
        name: "Body Contouring Session",
        duration: "90 min",
        price: "$295",
        description: "Advanced sculpting treatment for targeted fat reduction and skin tightening.",
      },
      {
        id: "luxury-massage",
        name: "Luxury Aromatherapy Massage",
        duration: "75 min",
        price: "$165",
        description: "Full-body relaxation with premium essential oils and expert techniques.",
        popular: true,
      },
      {
        id: "body-wrap",
        name: "Detox Body Wrap",
        duration: "60 min",
        price: "$145",
        description: "Purifying wrap treatment to eliminate toxins and nourish the skin.",
      },
    ],
  },
  {
    name: "Aesthetic Enhancements",
    services: [
      {
        id: "lip-filler",
        name: "Lip Enhancement",
        duration: "45 min",
        price: "$550",
        description: "Natural-looking lip augmentation with premium hyaluronic acid fillers.",
      },
      {
        id: "botox",
        name: "Botox Treatment",
        duration: "30 min",
        price: "$12/unit",
        description: "Precision injections for wrinkle reduction and prevention.",
        popular: true,
      },
      {
        id: "dermal-filler",
        name: "Dermal Filler Restoration",
        duration: "60 min",
        price: "$650",
        description: "Volume restoration for cheeks, jawline, and facial contouring.",
      },
    ],
  },
]

export function BookingPopup() {
  const { isBookingOpen, closeBooking, selectedService, setSelectedService } = useBooking()
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [bookingStep, setBookingStep] = useState<"services" | "details" | "confirm">("services")
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    notes: "",
  })

  // Reset state when popup closes
  useEffect(() => {
    if (!isBookingOpen) {
      setSelectedCategory(null)
      setBookingStep("services")
      setFormData({ name: "", email: "", phone: "", date: "", time: "", notes: "" })
    }
  }, [isBookingOpen])

  // Lock body scroll when popup is open
  useEffect(() => {
    if (isBookingOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [isBookingOpen])

  // Close on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeBooking()
    }
    window.addEventListener("keydown", handleEscape)
    return () => window.removeEventListener("keydown", handleEscape)
  }, [closeBooking])

  const getSelectedServiceDetails = () => {
    for (const category of serviceCategories) {
      const service = category.services.find((s) => s.id === selectedService)
      if (service) return { ...service, category: category.name }
    }
    return null
  }

  const handleServiceSelect = (serviceId: string) => {
    setSelectedService(serviceId)
    setBookingStep("details")
  }

  const handleBack = () => {
    if (bookingStep === "details") {
      setBookingStep("services")
      setSelectedService(null)
    } else if (bookingStep === "confirm") {
      setBookingStep("details")
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setBookingStep("confirm")
  }

  if (!isBookingOpen) return null

  const serviceDetails = getSelectedServiceDetails()

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-foreground/60 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={closeBooking}
      />

      {/* Popup Container */}
      <div className="relative w-full max-w-4xl max-h-[90vh] mx-4 bg-background rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-4 duration-500">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-background/95 backdrop-blur-md border-b border-border px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {bookingStep !== "services" && (
              <button
                onClick={handleBack}
                className="p-2 -ml-2 rounded-full hover:bg-muted transition-colors duration-200"
                aria-label="Go back"
              >
                <ChevronLeft className="w-5 h-5 text-foreground/70" />
              </button>
            )}
            <div>
              <h2 className="font-serif text-2xl text-foreground">
                {bookingStep === "services" && "Book Your Treatment"}
                {bookingStep === "details" && "Complete Your Booking"}
                {bookingStep === "confirm" && "Booking Confirmed"}
              </h2>
              <p className="text-sm text-foreground/60">
                {bookingStep === "services" && "Select from our signature treatments"}
                {bookingStep === "details" && serviceDetails?.name}
                {bookingStep === "confirm" && "We'll see you soon"}
              </p>
            </div>
          </div>
          <button
            onClick={closeBooking}
            className="p-2 rounded-full hover:bg-muted transition-colors duration-200"
            aria-label="Close booking"
          >
            <X className="w-5 h-5 text-foreground/70" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto max-h-[calc(90vh-80px)]">
          {/* Services Selection */}
          {bookingStep === "services" && (
            <div className="p-6 space-y-8">
              {serviceCategories.map((category, categoryIndex) => (
                <div
                  key={category.name}
                  className="animate-in slide-in-from-bottom-4 fade-in duration-500"
                  style={{ animationDelay: `${categoryIndex * 100}ms` }}
                >
                  <h3 className="font-serif text-xl text-foreground mb-4 flex items-center gap-2">
                    <span className="w-8 h-px bg-primary/30" />
                    {category.name}
                  </h3>
                  <div className="grid gap-3">
                    {category.services.map((service, serviceIndex) => (
                      <button
                        key={service.id}
                        onClick={() => handleServiceSelect(service.id)}
                        className={cn(
                          "group relative w-full text-left p-4 md:p-5 rounded-xl border border-border bg-card",
                          "hover:border-primary/40 hover:bg-secondary/50 hover:shadow-lg",
                          "transition-all duration-300 transform hover:-translate-y-0.5",
                          "animate-in slide-in-from-right fade-in duration-500",
                        )}
                        style={{ animationDelay: `${categoryIndex * 100 + serviceIndex * 50}ms` }}
                      >
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h4 className="font-medium text-foreground group-hover:text-primary transition-colors duration-200">
                                {service.name}
                              </h4>
                              {service.popular && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-medium">
                                  <Sparkles className="w-3 h-3" />
                                  Popular
                                </span>
                              )}
                            </div>
                            <p className="text-sm text-foreground/60 line-clamp-1 md:line-clamp-none">
                              {service.description}
                            </p>
                          </div>
                          <div className="flex items-center gap-4 md:gap-6">
                            <div className="flex items-center gap-1.5 text-sm text-foreground/70">
                              <Clock className="w-4 h-4" />
                              {service.duration}
                            </div>
                            <div className="flex items-center gap-1.5 text-sm font-medium text-foreground">
                              <DollarSign className="w-4 h-4" />
                              {service.price.replace("$", "")}
                            </div>
                            <ArrowRight className="w-4 h-4 text-foreground/40 group-hover:text-primary group-hover:translate-x-1 transition-all duration-200" />
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Booking Details Form */}
          {bookingStep === "details" && serviceDetails && (
            <div className="p-6 animate-in slide-in-from-right fade-in duration-500">
              {/* Selected Service Summary */}
              <div className="p-4 rounded-xl bg-secondary/50 border border-border mb-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-foreground/50 mb-1">
                      {serviceDetails.category}
                    </p>
                    <h4 className="font-serif text-xl text-foreground">{serviceDetails.name}</h4>
                    <p className="text-sm text-foreground/60 mt-1">{serviceDetails.description}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-serif text-2xl text-foreground">{serviceDetails.price}</p>
                    <p className="text-sm text-foreground/60">{serviceDetails.duration}</p>
                  </div>
                </div>
              </div>

              {/* Booking Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Full Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all duration-200"
                      placeholder="Your full name"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Email Address</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all duration-200"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Phone Number</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all duration-200"
                      placeholder="(555) 123-4567"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">Preferred Date</label>
                    <input
                      type="date"
                      required
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all duration-200"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Preferred Time</label>
                  <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
                    {["9:00 AM", "10:30 AM", "12:00 PM", "2:00 PM", "3:30 PM", "5:00 PM"].map((time) => (
                      <button
                        key={time}
                        type="button"
                        onClick={() => setFormData({ ...formData, time })}
                        className={cn(
                          "px-3 py-2 rounded-lg border text-sm font-medium transition-all duration-200",
                          formData.time === time
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border bg-background text-foreground hover:border-primary/40 hover:bg-secondary/50",
                        )}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Special Requests (Optional)</label>
                  <textarea
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    rows={3}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all duration-200 resize-none"
                    placeholder="Any allergies, preferences, or special requirements..."
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-6 text-base font-medium tracking-wide transition-all duration-300 group"
                >
                  <Calendar className="w-5 h-5 mr-2" />
                  Confirm Booking
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                </Button>
              </form>
            </div>
          )}

          {/* Confirmation */}
          {bookingStep === "confirm" && serviceDetails && (
            <div className="p-6 md:p-12 text-center animate-in zoom-in-95 fade-in duration-500">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
                <Check className="w-10 h-10 text-primary" />
              </div>
              <h3 className="font-serif text-3xl text-foreground mb-2">Booking Confirmed!</h3>
              <p className="text-foreground/60 mb-8 max-w-md mx-auto">
                Thank you for choosing Xtílo Beauty Esthetics. We've sent a confirmation email to{" "}
                <span className="text-foreground font-medium">{formData.email}</span>
              </p>

              <div className="p-6 rounded-xl bg-card border border-border max-w-sm mx-auto mb-8">
                <h4 className="font-serif text-xl text-foreground mb-4">Appointment Details</h4>
                <div className="space-y-3 text-left">
                  <div className="flex justify-between text-sm">
                    <span className="text-foreground/60">Service</span>
                    <span className="text-foreground font-medium">{serviceDetails.name}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-foreground/60">Date</span>
                    <span className="text-foreground font-medium">{formData.date}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-foreground/60">Time</span>
                    <span className="text-foreground font-medium">{formData.time}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-foreground/60">Duration</span>
                    <span className="text-foreground font-medium">{serviceDetails.duration}</span>
                  </div>
                  <div className="flex justify-between text-sm pt-3 border-t border-border">
                    <span className="text-foreground/60">Total</span>
                    <span className="font-serif text-xl text-foreground">{serviceDetails.price}</span>
                  </div>
                </div>
              </div>

              <Button onClick={closeBooking} variant="outline" size="lg" className="px-8 bg-transparent">
                Done
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
