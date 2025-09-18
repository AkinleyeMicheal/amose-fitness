import ServiceCard from "./service-card"
import FAQSection from "./faq-section"

export default function ServicesSection() {
  return (
    <section id="services" className="relative overflow-hidden bg-neutral-900 rounded-3xl mt-8 ring-1 ring-white/10">
      <div className="relative max-w-7xl sm:px-6 mx-auto p-4 sm:p-6">
        <div className="flex items-center justify-between mb-6 sm:mb-8">
          <p className="text-xs font-medium text-white/60 uppercase tracking-wide font-work-sans">/Services</p>
          <span className="text-xs font-medium text-white/60 font-work-sans">(03)</span>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-white leading-tight mb-6 sm:mb-8 tracking-tight font-medium font-manrope">
          Coaching tracks engineered for progress.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Starter */}
          <ServiceCard
            title="Starter"
            subtitle="Build habits, master form, get moving"
            note="( Kickstart in 2 days )"
            frequency="3 Days/Week"
            price="$ 149"
            features={[
              { included: true, text: "Foundational strength plan" },
              { included: true, text: "Video form library" },
              { included: false, text: "Custom macros" },
              { included: false, text: "Weekly check-ins" },
            ]}
          />

          {/* Performance (Most Popular) */}
          <ServiceCard
            title="Performance"
            subtitle="Strength, conditioning, and nutrition synergy"
            note="( Start in 3–5 days )"
            frequency="4–5 Days/Week"
            price="$ 299"
            popular={true}
            features={[
              { included: true, text: "Custom periodized programming" },
              { included: true, text: "Macro targets + adjustments" },
              { included: true, text: "Weekly video check-ins" },
              { included: false, text: "Lab testing" },
            ]}
          />

          {/* Elite */}
          <ServiceCard
            title="Elite"
            subtitle="High-touch coaching for athletes & founders"
            note="( Limited spots )"
            frequency="5–6 Days/Week"
            price="$ 699"
            features={[
              { included: true, text: "Daily feedback + form review" },
              { included: true, text: "Advanced peaking strategies" },
              { included: true, text: "Recovery & mobility blueprint" },
              { included: true, text: "Priority coach access" },
            ]}
          />
        </div>

        <p className="mt-4 sm:mt-6 text-xs text-white/60 font-work-sans">
          All plans include app access, progress tracking, and a private community.
        </p>

        {/* FAQs */}
        <FAQSection />
      </div>
    </section>
  )
}
