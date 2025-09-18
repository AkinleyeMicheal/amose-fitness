"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"

export default function TestimonialsSection() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)
  const [progress, setProgress] = useState(0)

  const testimonials = [
    {
      quote:
        "Amose dialed in my training and nutrition—PRs climbed, energy stabilized, and I finally feel athletic again.",
      author: "Jordan M. — Product Designer",
      image: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?w=96&q=80&auto=format&fit=crop",
    },
    {
      quote: "Dropped 8% body fat while adding 40 lb to my squat—without wrecking recovery. The plan fits my life.",
      author: "Asha R. — Founder & Mom of 2",
      image: "https://images.unsplash.com/photo-1554151228-14d9def656e4?w=96&q=80&auto=format&fit=crop",
    },
    {
      quote:
        "Came for pain-free training, stayed for the momentum. My shoulders move better and my sprints are faster.",
      author: "Diego V. — Amateur Sprinter",
      image: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=96&q=80&auto=format&fit=crop",
    },
  ]

  useEffect(() => {
    const duration = 7000
    let startTime = Date.now()

    const updateProgress = () => {
      const elapsed = Date.now() - startTime
      const progressPercent = (elapsed / duration) * 100

      if (progressPercent >= 100) {
        setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
        startTime = Date.now()
        setProgress(0)
      } else {
        setProgress(progressPercent)
      }
    }

    const interval = setInterval(updateProgress, 100)
    return () => clearInterval(interval)
  }, [currentTestimonial, testimonials.length])

  const goToTestimonial = (index: number) => {
    setCurrentTestimonial(index)
    setProgress(0)
  }

  return (
    <section className="relative overflow-hidden ring-white/10 ring-1 bg-neutral-900 rounded-3xl mt-8">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-56 opacity-30 blur-3xl"
        style={{ background: "radial-gradient(60% 60% at 50% 0%, rgba(34,197,94,0.18), rgba(34,197,94,0) 60%)" }}
      ></div>
      <div className="relative max-w-5xl sm:px-6 mx-auto pt-6 sm:pt-10 pr-4 pb-8 sm:pb-12 pl-4">
        <div className="flex items-center justify-between mb-6">
          <div className="inline-flex items-center gap-2">
            <p className="text-xs font-medium text-white/60 uppercase tracking-wide font-work-sans">/Testimonials</p>
            <Quote className="h-4 w-4 text-white/60" />
          </div>
          <span className="text-xs font-medium text-white/60 font-work-sans">(100+)</span>
        </div>

        <div className="relative rounded-2xl ring-1 ring-white/10 bg-neutral-950 p-4 sm:p-5 md:p-8">
          {/* Slides - improved responsive typography */}
          <div className="relative min-h-[200px] sm:min-h-[240px] md:min-h-[280px]">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={`${index === currentTestimonial ? "absolute inset-0 transition-opacity duration-500 ease-out opacity-100" : "absolute inset-0 transition-opacity duration-500 ease-out opacity-0 pointer-events-none"}`}
                aria-hidden={index !== currentTestimonial}
              >
                <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-white leading-tight tracking-tight font-medium font-manrope">
                  "{testimonial.quote}"
                </h3>
                <div className="mt-4 sm:mt-6 flex items-center justify-center gap-3">
                  <img
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.author.split(" — ")[0] + " headshot"}
                    className="h-6 w-6 sm:h-8 sm:w-8 rounded-full object-cover ring-1 ring-white/10"
                  />
                  <p className="text-xs sm:text-sm text-white/80 font-work-sans">{testimonial.author}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Controls - improved responsive controls */}
          <div className="mt-4 sm:mt-6 flex items-center justify-between gap-3">
            <div className="flex-1 h-1.5 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full bg-emerald-400 transition-[width] duration-[100ms]"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <div className="inline-flex items-center gap-2">
              <button
                onClick={() => goToTestimonial((currentTestimonial - 1 + testimonials.length) % testimonials.length)}
                className="inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl transition bg-neutral-900/80 text-white hover:bg-neutral-800 ring-1 ring-white/10"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
              </button>
              <button
                onClick={() => goToTestimonial((currentTestimonial + 1) % testimonials.length)}
                className="inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl transition bg-neutral-900/80 text-white hover:bg-neutral-800 ring-1 ring-white/10"
                aria-label="Next testimonial"
              >
                <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
              </button>
            </div>
          </div>

          {/* Dots */}
          <div className="mt-4 flex items-center justify-center gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToTestimonial(index)}
                className={`h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full transition ${
                  index === currentTestimonial ? "bg-emerald-400" : "bg-emerald-400/60 hover:bg-emerald-400/80"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
