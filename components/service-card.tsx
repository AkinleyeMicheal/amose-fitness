import { Check, Minus } from "lucide-react"

interface ServiceCardProps {
  title: string
  subtitle: string
  note: string
  frequency: string
  price: string
  popular?: boolean
  features: Array<{ included: boolean; text: string }>
}

export default function ServiceCard({
  title,
  subtitle,
  note,
  frequency,
  price,
  popular = false,
  features,
}: ServiceCardProps) {
  return (
    <article className="bg-neutral-950 rounded-3xl p-1 ring-1 ring-white/10">
      <div className="rounded-2xl bg-neutral-950 p-4 sm:p-6 md:p-8">
        {popular && (
          <div className="flex justify-center">
            <span className="inline-flex items-center rounded-full text-neutral-900 px-3 py-1 text-[11px] font-medium uppercase tracking-wide font-work-sans bg-green-500">
              Most popular
            </span>
          </div>
        )}
        <p
          className={`${popular ? "mt-3" : ""} text-xs text-neutral-400 text-center uppercase tracking-wide font-work-sans`}
        >
          {note}
        </p>
        <h3 className="mt-2 text-xl sm:text-2xl text-white text-center tracking-tight font-medium font-manrope">
          {title}
        </h3>
        <p className="mt-2 text-xs sm:text-sm text-neutral-300 text-center uppercase tracking-wide font-work-sans">
          {subtitle}
        </p>

        <div className="mt-4 sm:mt-5 overflow-hidden rounded-xl text-neutral-900 flex divide-x bg-green-500 divide-green-600/20">
          <div className="flex-1 py-2 sm:py-3 text-center text-xs sm:text-sm font-medium uppercase tracking-wide font-work-sans">
            {frequency}
          </div>
          <div className="flex-1 py-2 sm:py-3 text-center text-xs sm:text-sm font-semibold font-work-sans">{price}</div>
        </div>

        <ul className="mt-4 sm:mt-5 text-sm">
          {features.map((feature, index) => (
            <li
              key={index}
              className={`flex items-center gap-3 py-2 sm:py-3 ${index > 0 ? "border-t border-dotted border-white/10" : ""}`}
            >
              {feature.included ? (
                <Check className="h-4 w-4 text-green-400 flex-shrink-0" />
              ) : (
                <Minus className="h-4 w-4 text-neutral-500 flex-shrink-0" />
              )}
              <span
                className={`font-work-sans text-xs sm:text-sm ${feature.included ? "text-neutral-200" : "text-neutral-400"}`}
              >
                {feature.text}
              </span>
            </li>
          ))}
        </ul>

        <button className="mt-4 sm:mt-6 w-full inline-flex items-center justify-center rounded-xl px-4 py-3 text-sm font-medium text-neutral-900 transition font-work-sans bg-green-500 hover:bg-green-400">
          Reserve Now
        </button>
      </div>
    </article>
  )
}
