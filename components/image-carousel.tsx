"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react"

export default function ImageCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const slides = [
    {
      src: "https://images.unsplash.com/photo-1621619856624-42fd193a0661?w=1080&q=80",
      alt: "Strength training with barbell",
    },
    {
      src: "https://images.unsplash.com/photo-1558611848-73f7eb4001a1?q=80&w=1600&auto=format&fit=crop",
      alt: "Outdoor push-up workout",
    },
    {
      src: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1600&q=80",
      alt: "Kettlebell training",
    },
    {
      src: "https://images.unsplash.com/photo-1434682881908-b43d0467b798?w=800&q=80",
      alt: "Sprint training at track",
    },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [slides.length])

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <div className="relative overflow-hidden rounded-3xl bg-neutral-900 w-full ring-1 ring-white/10">
      <div className="relative h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px]">
        {/* Slides */}
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-500 ease-out ${
              index === currentSlide ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
            aria-hidden={index !== currentSlide}
          >
            <img
              src={slide.src || "/placeholder.svg"}
              alt={slide.alt}
              className="h-full w-full object-cover"
              loading={index === 0 ? "eager" : "lazy"}
            />
          </div>
        ))}

        {/* Navigation Buttons - improved mobile positioning */}
        <button
          onClick={prevSlide}
          className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-xl transition bg-neutral-900/80 text-white hover:bg-neutral-900 ring-1 ring-white/10"
        >
          <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 sm:h-10 sm:w-10 transition hover:bg-neutral-900 ring-white/10 ring-1 text-white bg-neutral-900/80 rounded-xl items-center justify-center"
        >
          <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
        </button>

        {/* Bottom left CTA - improved mobile responsiveness */}
        <div className="absolute left-2 sm:left-4 bottom-2 sm:bottom-4">
          <a
            href="#services"
            className="inline-flex items-center gap-2 rounded-xl px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium backdrop-blur transition text-neutral-900 font-work-sans bg-green-500 hover:bg-green-400"
          >
            View Program
            <ArrowUpRight className="h-3 w-3 sm:h-4 sm:w-4" />
          </a>
        </div>

        {/* Bottom center dots */}
        <div className="absolute bottom-2 sm:bottom-4 inset-x-0 flex items-center justify-center gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full transition ${
                index === currentSlide ? "bg-emerald-400" : "bg-emerald-400/60 hover:bg-emerald-400/80"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Bottom right label */}
        <div className="absolute right-2 sm:right-3 bottom-2 sm:bottom-3">
          <span className="rounded-2xl px-2 sm:px-3 py-1 text-xs font-medium backdrop-blur bg-white/10 text-white ring-1 ring-white/15 font-work-sans">
            Featured
          </span>
        </div>
      </div>
    </div>
  )
}
