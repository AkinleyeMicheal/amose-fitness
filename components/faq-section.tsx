"use client"

import { useState } from "react"
import { ChevronRight, HelpCircle, MessageCircle, ArrowUpRight, Calendar, Check } from "lucide-react"

export default function FAQSection() {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null)

  const faqs = [
    {
      question: "How soon can I start after I sign up?",
      answer:
        "You'll receive a quick intake within minutes. Most plans kick off in 48–72 hours after your movement screen and goals call.",
      details: ["Intake form + goals (same day)", "Movement screen (24–48h)", "Program delivered (by day 3–5)"],
    },
    {
      question: "What equipment do I need?",
      answer: "We adapt to what you have—bodyweight only, minimal gear, or full gym access.",
      equipmentTypes: [
        { type: "Minimal", description: "Band, KB/DB pair" },
        { type: "Standard", description: "Barbell + rack" },
        { type: "Home", description: "Adjustable DBs" },
      ],
    },
    {
      question: "Can I pause or cancel anytime?",
      answer: "Yes. You can pause for travel or recovery and resume when ready. Cancel anytime—no hidden fees.",
      note: "Just give us a 3‑day heads-up to adjust billing and programming cadence.",
    },
    {
      question: "How are nutrition plans built?",
      answer: "We calculate targets from your training load, body comp, and preferences—no crash diets.",
      details: ["Macro targets + meal ideas", "Iterative adjustments based on biofeedback"],
    },
    {
      question: "Do you coach beginners and advanced athletes?",
      answer:
        "Absolutely. Programming scales to your experience, lifestyle, and available time—from first-time lifters to competitive athletes.",
    },
  ]

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index)
  }

  return (
    <section className="mt-8 sm:mt-10 relative rounded-3xl ring-1 ring-white/10 bg-neutral-900/60 overflow-hidden">
      {/* Subtle glow */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[240px] opacity-30"
        style={{ background: "radial-gradient(60% 60% at 50% 0%, rgba(34,197,94,0.18), rgba(34,197,94,0) 60%)" }}
      ></div>

      <div className="relative p-4 sm:p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="inline-flex items-center gap-2">
            <span className="text-xs font-medium text-white/60 uppercase tracking-wide font-work-sans">/FAQs</span>
            <HelpCircle className="h-4 w-4 text-white/60" />
          </div>
          <span className="text-xs font-medium text-white/60 font-work-sans">(05)</span>
        </div>

        <h3 className="text-2xl sm:text-3xl md:text-4xl text-white tracking-tight font-medium font-manrope mb-4">
          Answers to common questions
        </h3>
        <p className="text-sm text-white/70 font-work-sans mb-6">
          Quick details on start dates, cancellations, adjustments, and how coaching works.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Accordion */}
          <div className="lg:col-span-8">
            <div className="space-y-2">
              {faqs.map((faq, index) => (
                <div key={index} className="rounded-2xl ring-1 ring-white/10 bg-neutral-900">
                  <button
                    className="w-full flex items-start justify-between gap-4 p-3 sm:p-4 md:p-5 rounded-2xl hover:bg-neutral-900 transition text-left"
                    aria-expanded={openFAQ === index}
                    onClick={() => toggleFAQ(index)}
                  >
                    <span className="text-sm sm:text-base text-white font-work-sans">{faq.question}</span>
                    <ChevronRight
                      className={`h-5 w-5 text-white/70 transition-transform duration-300 flex-shrink-0 ${openFAQ === index ? "rotate-90" : ""}`}
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-300 ${openFAQ === index ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-3 sm:px-4 md:px-6 pb-4 sm:pb-5 text-sm text-neutral-300 font-work-sans">
                        <p className="mb-3">{faq.answer}</p>
                        {faq.details && (
                          <ul className="space-y-1 text-neutral-400">
                            {faq.details.map((detail, detailIndex) => (
                              <li key={detailIndex} className="flex items-center gap-2">
                                <Check className="h-4 w-4 text-emerald-400 flex-shrink-0" />
                                <span className="text-xs sm:text-sm">{detail}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                        {faq.equipmentTypes && (
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-neutral-400">
                            {faq.equipmentTypes.map((equipment, equipIndex) => (
                              <div key={equipIndex} className="rounded-xl bg-neutral-950/70 ring-1 ring-white/10 p-3">
                                <p className="font-medium text-white/80 mb-1">{equipment.type}</p>
                                <p>{equipment.description}</p>
                              </div>
                            ))}
                          </div>
                        )}
                        {faq.note && <p className="text-neutral-400 text-xs sm:text-sm">{faq.note}</p>}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Support Card */}
          <aside className="lg:col-span-4">
            <div className="rounded-2xl ring-1 ring-white/10 bg-neutral-900 p-4 sm:p-5 md:p-6">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl bg-emerald-500/15 ring-1 ring-emerald-400/25 flex-shrink-0">
                  <MessageCircle className="h-4 w-4 sm:h-4.5 sm:w-4.5 text-emerald-300" />
                </span>
                <div>
                  <h4 className="text-sm sm:text-base text-white font-medium font-manrope tracking-tight">
                    Need a quick answer?
                  </h4>
                  <p className="text-xs text-white/70 font-work-sans">We reply within 24 hours on weekdays.</p>
                </div>
              </div>
              <div className="mt-4 sm:mt-5 grid grid-cols-1 gap-3">
                <a
                  href="mailto:coach@amose.fit"
                  className="inline-flex items-center justify-between rounded-xl px-4 py-3 ring-1 transition bg-neutral-950 ring-white/10 hover:bg-neutral-800"
                >
                  <span className="text-sm font-medium text-neutral-200 font-work-sans">Email Support</span>
                  <ArrowUpRight className="h-4 w-4 sm:h-4.5 sm:w-4.5 text-neutral-400" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-between rounded-xl px-4 py-3 ring-1 transition bg-neutral-950 ring-white/10 hover:bg-neutral-800"
                >
                  <span className="text-sm font-medium text-neutral-200 font-work-sans">Book a 15‑min call</span>
                  <Calendar className="h-4 w-4 sm:h-4.5 sm:w-4.5 text-neutral-400" />
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
