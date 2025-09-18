import { Activity, Instagram, Youtube, Music3, Mail } from "lucide-react"

export default function ProfileSection() {
  return (
    <div className="flex-1 flex flex-col space-y-3 sm:space-y-4">
      {/* Profile - improved responsive padding */}
      <div className="ring-1 ring-white/10 bg-neutral-900 rounded-3xl p-4 sm:p-5 shadow-sm">
        <div className="flex items-start gap-4">
          <div className="flex-1">
            <h2 className="text-lg sm:text-xl font-semibold tracking-tight font-work-sans">Amose</h2>
            <p className="text-sm text-neutral-300 font-work-sans flex items-center gap-2">
              <Activity className="h-4 w-4 text-green-300" />
              Performance Coaching
            </p>
            <p className="mt-3 text-sm leading-6 text-neutral-300 font-work-sans">
              Strength-forward, evidence-based training. Sustainable results through smart programming, nutrition
              guidance, and athlete-grade accountability.
            </p>
          </div>
        </div>
      </div>

      <div className="ring-1 ring-white/10 bg-[url('https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1600&auto=format&fit=crop')] bg-cover bg-center rounded-3xl p-5 shadow-sm flex-1 min-h-[120px] sm:min-h-[200px] lg:min-h-0"></div>

      {/* Social / Contact - improved mobile spacing */}
      <div className="space-y-2 sm:space-y-3">
        <a
          href="#"
          className="flex items-center justify-between rounded-2xl px-4 py-3 ring-1 transition bg-neutral-900 ring-white/10 hover:bg-neutral-800"
        >
          <span className="text-sm font-medium text-neutral-200 font-work-sans">Instagram</span>
          <Instagram className="h-5 w-5 text-neutral-400" />
        </a>

        <a
          href="#"
          className="flex items-center justify-between rounded-2xl px-4 py-3 ring-1 transition bg-neutral-900 ring-white/10 hover:bg-neutral-800"
        >
          <span className="text-sm font-medium text-neutral-200 font-work-sans">YouTube</span>
          <Youtube className="h-5 w-5 text-neutral-400" />
        </a>

        <a
          href="#"
          className="flex items-center justify-between rounded-2xl px-4 py-3 ring-1 transition bg-neutral-900 ring-white/10 hover:bg-neutral-800"
        >
          <span className="text-sm font-medium text-neutral-200 font-work-sans">TikTok</span>
          <Music3 className="h-5 w-5 text-neutral-400" />
        </a>

        <a
          href="#services"
          className="flex items-center justify-between rounded-2xl px-4 py-3 ring-1 transition text-neutral-900 bg-green-500 ring-green-400/40 hover:bg-green-400"
        >
          <span className="text-sm font-medium font-work-sans">Start Now</span>
          <Mail className="h-5 w-5" />
        </a>
      </div>
    </div>
  )
}
