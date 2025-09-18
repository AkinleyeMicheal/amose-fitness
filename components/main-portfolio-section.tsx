import ImageCarousel from "./image-carousel"
import ProfileSection from "./profile-section"

export default function MainPortfolioSection() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 p-4">
      {/* Left: Carousel - improved responsive layout */}
      <section className="lg:col-span-2 flex">
        <ImageCarousel />
      </section>

      {/* Right: Profile + Links - better mobile spacing */}
      <aside className="flex flex-col min-h-[400px] lg:min-h-[600px]">
        <ProfileSection />
      </aside>
    </div>
  )
}
