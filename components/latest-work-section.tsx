import { BarChart3, Plus } from "lucide-react"

export default function LatestWorkSection() {
  const programs = [
    {
      id: 1,
      title: "Phase 3: Hypertrophy & Power Blend",
      description:
        "A progressive overload block pairing compound lifts with velocity work to drive lean growth and speed.",
      date: "May 30, 2025",
      category: "Strength",
      image: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=1600&q=80",
      featured: true,
    },
    {
      id: 2,
      title: "Engine 30: ESD Intervals",
      description: "Energy-system intervals to build work capacity without sacrificing recovery.",
      date: "May 23, 2025",
      category: "Conditioning",
      image: "https://images.unsplash.com/photo-1635151227785-429f420c6b9d?w=1080&q=80",
    },
    {
      id: 3,
      title: "Reset: Joint Prep & Breathwork",
      description: "Restore range, improve bracing, and prime lifts with targeted protocols.",
      date: "May 16, 2025",
      category: "Mobility",
      image: "https://images.unsplash.com/photo-1518458717367-249ba15389d2?w=800&q=80",
    },
    {
      id: 4,
      title: "Acceleration Fundamentals",
      description: "Micro-dosed sprint sessions to level up power and mechanics.",
      date: "May 12, 2025",
      category: "Speed",
      image: "https://images.unsplash.com/photo-1594882645126-14020914d58d?w=800&q=80",
    },
    {
      id: 5,
      title: "Macro Map: Cut Phase",
      description: "Structured deficit with satiety strategies and performance safeguards.",
      date: "May 9, 2025",
      category: "Nutrition",
      image: "https://images.unsplash.com/photo-1635151227785-429f420c6b9d?w=1080&q=80",
    },
  ]

  return (
    <section id="programs" className="bg-neutral-900/60 ring-white/10 ring-1 rounded-3xl mt-8 p-4 sm:p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <p className="text-xs font-medium text-neutral-400 uppercase tracking-wide font-work-sans inline-flex items-center gap-2">
          <BarChart3 className="h-3.5 w-3.5" />
          /Programs
        </p>
        <span className="text-xs font-medium text-neutral-400 font-work-sans">(06)</span>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-start justify-between mb-6 sm:mb-8">
        <div className="max-w-3xl">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white tracking-tight font-medium font-manrope">
            Latest training cycles and client wins.
          </h2>
          <p className="mt-3 sm:mt-4 text-sm md:text-base text-neutral-300 font-work-sans">
            Strength, conditioning, and athletic performance programs engineered for sustainable progress.
          </p>
        </div>
        <a
          href="#"
          className="hidden sm:inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition bg-neutral-900 ring-1 ring-white/10 hover:bg-neutral-800 text-white font-work-sans whitespace-nowrap"
        >
          View all programs
          <Plus className="h-4 w-4" />
        </a>
      </div>

      {/* Grid - improved responsive grid layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        {/* Feature Card (spans 2) */}
        <article className="lg:col-span-2 rounded-3xl p-1 ring-1 bg-neutral-900 ring-white/10">
          <div className="relative overflow-hidden rounded-2xl">
            <img
              src={programs[0].image || "/placeholder.svg"}
              alt={programs[0].title}
              className="h-[280px] sm:h-[360px] md:h-[460px] w-full object-cover"
              loading="lazy"
            />
            <span className="absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-medium ring-1 font-work-sans bg-green-500/15 text-green-300 ring-green-500/25">
              {programs[0].category}
            </span>
            <div className="pointer-events-none absolute inset-x-0 bottom-0">
              <div className="h-32 sm:h-40 bg-gradient-to-t from-neutral-950/90 via-neutral-900/40 to-transparent"></div>
            </div>
            <div className="absolute left-3 sm:left-4 right-3 sm:right-4 bottom-3 sm:bottom-4">
              <p className="text-xs font-medium text-white/80 font-work-sans">{programs[0].date}</p>
              <h3 className="mt-1 text-lg sm:text-xl md:text-2xl text-white tracking-tight font-medium font-manrope">
                {programs[0].title}
              </h3>
              <p className="mt-2 text-sm text-white/80 font-work-sans">{programs[0].description}</p>
            </div>
          </div>
        </article>

        {/* Other Cards - improved responsive card layout */}
        {programs.slice(1).map((program) => (
          <article key={program.id} className="ring-1 ring-white/10 bg-neutral-900 rounded-3xl p-1">
            <div className="overflow-hidden rounded-2xl relative">
              <img
                src={program.image || "/placeholder.svg"}
                alt={program.title}
                className="h-[200px] sm:h-[240px] md:h-[260px] w-full object-cover"
                loading="lazy"
              />
              <span className="absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-medium ring-1 font-work-sans bg-green-500/15 text-green-300 ring-green-500/25">
                {program.category}
              </span>
            </div>
            <div className="px-3 sm:px-4 pt-3 sm:pt-4 pb-4 sm:pb-6">
              <p className="text-xs font-medium text-neutral-400 font-work-sans">{program.date}</p>
              <h4 className="mt-1 text-base sm:text-lg font-semibold tracking-tight text-white font-work-sans">
                {program.title}
              </h4>
              <p className="mt-2 text-sm text-neutral-300 font-work-sans">{program.description}</p>
            </div>
          </article>
        ))}
      </div>

      {/* Mobile View-all */}
      <div className="mt-6 sm:hidden">
        <a
          href="#"
          className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition bg-neutral-900 ring-1 ring-white/10 hover:bg-neutral-800 text-white w-full justify-center font-work-sans"
        >
          View all programs
          <Plus className="h-4 w-4" />
        </a>
      </div>
    </section>
  )
}
