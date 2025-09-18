import { BarChart3, Activity } from "lucide-react"

export default function AboutSection() {
  return (
    <section id="about" className="bg-neutral-900/60 ring-1 ring-white/10 rounded-3xl mt-8 p-4 sm:p-6">
      <div className="flex items-center justify-between mb-6">
        <p className="text-xs font-medium text-neutral-400 uppercase tracking-wide font-work-sans">/About</p>
        <span className="text-xs font-medium text-neutral-400 font-work-sans">(02)</span>
      </div>

      <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white mb-6 sm:mb-8 tracking-tight font-medium font-manrope">
        Stronger, smarter, sustainable.
      </h3>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
        {/* Main Content */}
        <div className="lg:col-span-8">
          <div className="relative overflow-hidden bg-neutral-900 ring-1 ring-white/10 rounded-3xl shadow-sm">
            <img
              src="https://images.unsplash.com/photo-1558611848-73f7eb4001a1?q=80&w=1600&auto=format&fit=crop"
              alt="Coach guiding athlete"
              className="h-64 sm:h-80 md:h-96 w-full object-cover"
            />
            <div className="bg-neutral-900/80 backdrop-blur p-4 sm:p-6 ring-1 ring-white/10">
              <div className="prose prose-invert max-w-none">
                <p className="text-base sm:text-lg text-neutral-200 leading-relaxed mb-4 font-work-sans">
                  Amose delivers high-performance coaching for all levels—integrating strength training, conditioning,
                  mobility, and nutrition into one cohesive system.
                </p>
                <p className="text-sm sm:text-base text-neutral-300 mb-4 font-work-sans">
                  Our approach: progressive programming, technique-first movement, and data-informed adjustments. You'll
                  train hard, recover smarter, and stack weekly wins that compound.
                </p>
                <p className="text-sm sm:text-base text-neutral-300 font-work-sans">
                  Based in California, we coach in-person and online. Whether you're chasing a first pull-up or a
                  podium, we tailor plans that meet you where you are—and take you further.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar - improved responsive sidebar layout */}
        <div className="lg:col-span-4 flex flex-col gap-4 sm:gap-6">
          {/* Stats Card */}
          <div className="ring-1 ring-white/10 bg-neutral-900 rounded-3xl p-4 sm:p-6 shadow-sm">
            <div className="flex gap-2 text-xs text-neutral-400 mb-4 items-center uppercase tracking-wide">
              <BarChart3 className="h-3.5 w-3.5" />
              <span className="font-work-sans">By the Numbers</span>
            </div>
            <div className="space-y-3 sm:space-y-4">
              <div>
                <p className="text-xl sm:text-2xl text-white tracking-tight font-medium font-manrope">800+</p>
                <p className="text-sm text-neutral-300 font-work-sans">Clients Coached</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl text-white tracking-tight font-medium font-manrope">7</p>
                <p className="text-sm text-neutral-300 font-work-sans">Years Experience</p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl text-white tracking-tight font-medium font-manrope">15k+</p>
                <p className="text-sm text-neutral-300 font-work-sans">Total lbs PRs</p>
              </div>
            </div>
          </div>

          {/* Methods Card */}
          <div className="bg-neutral-900 rounded-3xl shadow-sm p-4 sm:p-6 ring-1 ring-white/10">
            <div className="flex items-center gap-2 text-xs mb-4 uppercase tracking-wide text-green-300">
              <Activity className="h-3.5 w-3.5" />
              <span className="font-work-sans">Training Focus</span>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-white/90 text-sm font-work-sans">Compound Strength</span>
                <span className="text-neutral-400 text-xs font-work-sans">Foundation</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-white/90 text-sm font-work-sans">Speed & Power</span>
                <span className="text-neutral-400 text-xs font-work-sans">Performance</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-white/90 text-sm font-work-sans">Mobility & Prep</span>
                <span className="text-neutral-400 text-xs font-work-sans">Longevity</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-white/90 text-sm font-work-sans">Nutrition Strategy</span>
                <span className="text-neutral-400 text-xs font-work-sans">Fuel</span>
              </div>
            </div>
          </div>

          {/* Recognition Card */}
          <div className="ring-1 ring-white/10 bg-neutral-900 rounded-3xl p-4 sm:p-6 shadow-sm">
            <div className="flex gap-2 text-xs text-neutral-400 mb-4 items-center uppercase tracking-wide">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-3.5 w-3.5"
              >
                <path d="M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978"></path>
                <path d="M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978"></path>
                <path d="M18 9h1.5a1 1 0 0 0 0-5H18"></path>
                <path d="M4 22h16"></path>
                <path d="M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z"></path>
                <path d="M6 9H4.5a1 1 0 0 1 0-5H6"></path>
              </svg>
              <span className="font-work-sans">Results</span>
            </div>
            <div className="space-y-2">
              <p className="text-sm text-neutral-300 font-work-sans">200+ body recompositions</p>
              <p className="text-sm text-neutral-300 font-work-sans">1000+ new 1RM PRs logged</p>
              <p className="text-sm text-neutral-300 font-work-sans">Featured in local athletics clubs</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
