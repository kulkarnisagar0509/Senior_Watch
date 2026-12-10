import { trustBar } from '../../data/content'
import Reveal from '../ui/Reveal'

/**
 * TrustBar — compact credibility strip (icons + labels) derived from
 * existing company facts. Sits between hero and services.
 */
export default function TrustBar() {
  return (
    <section className="relative z-10 bg-bg-mint py-12">
      <div className="container-page">
        <Reveal variant="up">
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {trustBar.map((item) => {
              const Icon = item.icon
              return (
                <li
                  key={item.label}
                  className="group flex items-center gap-3 rounded-2xl border border-secondary/10 bg-white px-5 py-4 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-secondary/20 hover:shadow-cardhover"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-white shadow-soft transition-transform duration-300 group-hover:scale-105">
                    <Icon size={20} />
                  </span>
                  <span className="text-sm font-semibold leading-snug text-ink">
                    {item.label}
                  </span>
                </li>
              )
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}