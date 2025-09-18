"use client"

import Header from "@/components/header"
import HeroSection from "@/components/hero-section"
import MainPortfolioSection from "@/components/main-portfolio-section"
import LatestWorkSection from "@/components/latest-work-section"
import AboutSection from "@/components/about-section"
import MidPageCTA from "@/components/mid-page-cta"
import TestimonialsSection from "@/components/testimonials-section"
import ServicesSection from "@/components/services-section"
import BottomCTA from "@/components/bottom-cta"
import Footer from "@/components/footer"

export default function AmoseFitnessPage() {
  return (
    <div className="min-h-screen">
      {/* Aura Background */}
      <div className="fixed top-0 w-full h-screen -z-10">
        <div className="absolute top-0 left-0 -z-10 w-full h-full bg-gradient-to-br from-neutral-950 via-neutral-950 to-neutral-900"></div>
      </div>

      {/* Navigation */}
      <Header />

      {/* Main Content */}
      <main className="max-w-7xl sm:px-6 mx-auto px-4 pb-0">
        <div className="bg-neutral-900/60 ring-1 ring-white/10 rounded-3xl space-y-4">
          {/* Hero Section */}
          <HeroSection />

          {/* Main Portfolio Layout */}
          <MainPortfolioSection />
        </div>

        {/* Latest Work */}
        <LatestWorkSection />

        {/* About Section */}
        <AboutSection />

        {/* Mid-page CTA */}
        <MidPageCTA />

        {/* Testimonials */}
        <TestimonialsSection />

        {/* Services */}
        <ServicesSection />

        {/* Bottom CTA */}
        <BottomCTA />
      </main>

      {/* Footer - moved outside main to match other sections width */}
      <Footer />
    </div>
  )
}
