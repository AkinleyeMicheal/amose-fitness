import { Zap, MoveRight, Play } from "lucide-react"

export default function MidPageCTA() {
  return (
    <section className="bg-neutral-900/60 ring-1 ring-white/10 rounded-3xl mt-8 overflow-hidden">
      <div className="relative">
        <div
          className="pointer-events-none absolute inset-x-0 -top-20 h-56 opacity-30 blur-3xl"
          style={{ background: "radial-gradient(60% 60% at 50% 0%, rgba(34,197,94,0.18), rgba(34,197,94,0) 60%)" }}
        ></div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-0">
          <div className="md:col-span-7 p-4 sm:p-6 md:p-10">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-wide text-green-300">
              <Zap className="h-4 w-4" />
              <span className="font-work-sans">Limited bonus</span>
            </div>
            <h3 className="mt-3 text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-white tracking-tight font-medium font-manrope">
              Get your personalized starter blueprint.
            </h3>
            <p className="mt-3 text-sm sm:text-base text-neutral-300 font-work-sans">
              Answer 6 quick questions and receive a free 7‑day plan tailored to your space, schedule, and goal.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-neutral-900 transition font-work-sans bg-green-500 hover:bg-green-400"
              >
                Start assessment
                <MoveRight className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-medium transition bg-neutral-900 ring-1 ring-white/10 hover:bg-neutral-800 text-white font-work-sans"
              >
                See how it works
                <Play className="h-4 w-4" />
              </a>
            </div>
            <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 text-xs text-white/70">
              <div className="inline-flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-green-500/70 ring-2 ring-green-500/20"></span>
                <span className="font-work-sans">Takes ~90 seconds</span>
              </div>
              <div className="inline-flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-green-500/70 ring-2 ring-green-500/20"></span>
                <span className="font-work-sans">No credit card</span>
              </div>
            </div>
          </div>
          <div className="md:col-span-5 relative">
            <div
              className="absolute inset-0 pointer-events-none opacity-20"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 80% 20%, rgba(34,197,94,0.6) 0, rgba(34,197,94,0) 40%), radial-gradient(circle at 20% 80%, rgba(34,197,94,0.4) 0, rgba(34,197,94,0) 45%)",
              }}
            ></div>
            <div className="h-48 sm:h-64 md:h-full bg-center ring-1 ring-white/10 md:rounded-tr-3xl md:rounded-bl-none bg-[url('https://images.unsplash.com/photo-1554344728-77cf90d9ed26?w=1400&q=80&auto=format&fit=crop')] bg-cover"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
