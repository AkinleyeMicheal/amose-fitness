import { Plus, Calendar } from "lucide-react"

export default function BottomCTA() {
  return (
    <section className="relative overflow-hidden bg-neutral-900/60 ring-1 ring-white/10 rounded-3xl mt-8">
      <div
        className="pointer-events-none absolute inset-x-0 -top-24 h-56 opacity-30 blur-3xl"
        style={{ background: "radial-gradient(60% 60% at 50% 0%, rgba(34,197,94,0.18), rgba(34,197,94,0) 60%)" }}
      ></div>
      <div className="relative max-w-7xl sm:px-6 mx-auto p-4 sm:p-6 md:p-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 items-center">
          <div className="md:col-span-8">
            <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-white tracking-tight font-medium font-manrope">
              Ready to train the Amose way?
            </h3>
            <p className="mt-3 text-sm sm:text-base text-neutral-300 font-work-sans">
              Join today and get your first week dialed in with precise programming and nutrition guidance.
            </p>
          </div>
          <div className="md:col-span-4 flex flex-col sm:flex-row md:flex-col lg:flex-row md:justify-end gap-3">
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-neutral-900 transition font-work-sans bg-green-500 hover:bg-green-400"
            >
              Join Now
              <Plus className="h-4 w-4 sm:h-4.5 sm:w-4.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-medium transition bg-neutral-900 ring-1 ring-white/10 hover:bg-neutral-800 text-white font-work-sans"
            >
              Schedule a Call
              <Calendar className="h-4 w-4 sm:h-4.5 sm:w-4.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
