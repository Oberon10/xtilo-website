"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

interface BookingContextType {
  isBookingOpen: boolean
  openBooking: () => void
  closeBooking: () => void
  selectedService: string | null
  setSelectedService: (service: string | null) => void
}

const BookingContext = createContext<BookingContextType | undefined>(undefined)

export function BookingProvider({ children }: { children: ReactNode }) {
  const [isBookingOpen, setIsBookingOpen] = useState(false)
  const [selectedService, setSelectedService] = useState<string | null>(null)

  const openBooking = () => setIsBookingOpen(true)
  const closeBooking = () => {
    setIsBookingOpen(false)
    setSelectedService(null)
  }

  return (
    <BookingContext.Provider value={{ isBookingOpen, openBooking, closeBooking, selectedService, setSelectedService }}>
      {children}
    </BookingContext.Provider>
  )
}

export function useBooking() {
  const context = useContext(BookingContext)
  if (!context) {
    throw new Error("useBooking must be used within a BookingProvider")
  }
  return context
}
