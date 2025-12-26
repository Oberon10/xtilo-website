"use client"

import type { ReactNode } from "react"
import { cn } from "@/lib/utils"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

interface AnimatedSectionProps {
  children: ReactNode
  className?: string
  animation?: "fade-up" | "fade-in" | "slide-left" | "slide-right" | "scale"
  delay?: number
}

export function AnimatedSection({ children, className, animation = "fade-up", delay = 0 }: AnimatedSectionProps) {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>()

  const animationClasses = {
    "fade-up": isVisible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0",
    "fade-in": isVisible ? "opacity-100" : "opacity-0",
    "slide-left": isVisible ? "translate-x-0 opacity-100" : "-translate-x-12 opacity-0",
    "slide-right": isVisible ? "translate-x-0 opacity-100" : "translate-x-12 opacity-0",
    scale: isVisible ? "scale-100 opacity-100" : "scale-95 opacity-0",
  }

  return (
    <div
      ref={ref}
      className={cn("transition-all duration-700 ease-out", animationClasses[animation], className)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}
