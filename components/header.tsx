"use client"

import { useState } from "react"
import { Menu, Flashlight, X } from "lucide-react"

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setMobileMenuOpen(false)
    }
  }

  return (
    <header className="sticky top-0 z-40 backdrop-blur-none">
      <div className="max-w-7xl sm:px-6 mx-auto px-4">
        <div className="flex ring-1 ring-white/10 bg-neutral-900/90 rounded-3xl mt-2 mb-2 pt-4 pr-4 sm:pr-8 pb-4 pl-4 sm:pl-8 items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => scrollToSection("hero")}
              className="text-lg font-semibold text-white tracking-tight font-work-sans hover:text-green-400 transition"
            >
              Amose
            </button>
          </div>

          {/* Desktop Navigation - added proper navigation links */}
          <nav className="hidden md:flex items-center gap-6">
            <button
              onClick={() => scrollToSection("programs")}
              className="transition hover:text-white text-sm font-medium text-neutral-300 font-work-sans"
            >
              Programs
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="text-sm font-medium transition text-neutral-300 hover:text-white font-work-sans"
            >
              Coaching
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="text-sm font-medium transition text-neutral-300 hover:text-white font-work-sans"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="text-sm font-medium transition text-neutral-300 hover:text-white font-work-sans"
            >
              Contact
            </button>
          </nav>

          <button
            onClick={() => scrollToSection("services")}
            className="hidden md:inline-flex h-9 items-center gap-2 rounded-full px-4 border transition border-white/10 bg-green-500/10 text-green-300 hover:bg-green-500/20"
          >
            <span className="text-sm font-medium font-work-sans">Join Now</span>
            <Flashlight className="h-4 w-4" />
          </button>

          {/* Mobile Menu Button - added mobile menu functionality */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border transition border-white/10 hover:bg-neutral-800 text-white"
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Navigation Menu - added responsive mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-2 ring-1 ring-white/10 bg-neutral-900/95 rounded-3xl p-4 backdrop-blur-sm">
            <nav className="flex flex-col gap-4">
              <button
                onClick={() => scrollToSection("programs")}
                className="text-left text-sm font-medium text-neutral-300 hover:text-white transition font-work-sans py-2"
              >
                Programs
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className="text-left text-sm font-medium text-neutral-300 hover:text-white transition font-work-sans py-2"
              >
                Coaching
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="text-left text-sm font-medium text-neutral-300 hover:text-white transition font-work-sans py-2"
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-left text-sm font-medium text-neutral-300 hover:text-white transition font-work-sans py-2"
              >
                Contact
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 border transition border-white/10 bg-green-500/10 text-green-300 hover:bg-green-500/20 font-work-sans"
              >
                <span className="text-sm font-medium">Join Now</span>
                <Flashlight className="h-4 w-4" />
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
