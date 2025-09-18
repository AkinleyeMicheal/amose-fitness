"use client"

import { Instagram, Youtube, Music3 } from "lucide-react"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer id="contact" className="mt-8">
      <div className="max-w-7xl sm:px-6 mx-auto px-4">
        <div className="ring-1 ring-white/10 bg-neutral-900/80 rounded-3xl p-4 sm:p-6 md:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="sm:col-span-2">
              <h4 className="text-lg sm:text-xl text-white font-semibold tracking-tight font-work-sans">
                Amose Fitness
              </h4>
              <p className="mt-2 text-sm text-neutral-400 font-work-sans">
                Strength-forward, evidence-based coaching for sustainable performance.
              </p>
              <div className="mt-4 flex items-center gap-3">
                <a
                  href="#"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl ring-1 ring-white/10 hover:bg-neutral-800 text-white transition"
                  aria-label="Instagram"
                >
                  <Instagram className="h-[18px] w-[18px]" />
                </a>
                <a
                  href="#"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl ring-1 ring-white/10 hover:bg-neutral-800 text-white transition"
                  aria-label="YouTube"
                >
                  <Youtube className="h-[18px] w-[18px]" />
                </a>
                <a
                  href="#"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl ring-1 ring-white/10 hover:bg-neutral-800 text-white transition"
                  aria-label="TikTok"
                >
                  <Music3 className="h-[18px] w-[18px]" />
                </a>
              </div>
            </div>
            <div>
              <h5 className="text-sm font-semibold text-white font-work-sans">Explore</h5>
              <ul className="mt-3 space-y-2 text-sm text-neutral-300 font-work-sans">
                <li>
                  <button
                    onClick={() => document.getElementById("programs")?.scrollIntoView({ behavior: "smooth" })}
                    className="hover:text-white transition text-left"
                  >
                    Programs
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })}
                    className="hover:text-white transition text-left"
                  >
                    Coaching
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
                    className="hover:text-white transition text-left"
                  >
                    About
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h5 className="text-sm font-semibold text-white font-work-sans">Contact</h5>
              <ul className="mt-3 space-y-2 text-sm text-neutral-300 font-work-sans">
                <li>
                  <a href="mailto:coach@amose.fit" className="hover:text-white transition">
                    coach@amose.fit
                  </a>
                </li>
                <li>
                  <span className="text-neutral-400">Mon–Fri · 9am–5pm PT</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-6 border-t border-white/10 pt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <p className="text-xs text-neutral-400 font-work-sans">
              © {currentYear} Amose Fitness. All rights reserved.
            </p>
            <div className="flex items-center gap-4 text-xs text-neutral-400 font-work-sans">
              <a href="#" className="hover:text-white transition">
                Privacy
              </a>
              <a href="#" className="hover:text-white transition">
                Terms
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
