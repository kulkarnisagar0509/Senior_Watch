import { FiAward, FiClock, FiMapPin } from 'react-icons/fi'
import { hero } from '../../data/content'
import Container from '../ui/Container'
import Reveal from '../ui/Reveal'
import Counter from '../ui/Counter'

const ICONS = [FiAward, FiClock, FiMapPin]

/**
 * Stats — standalone credibility band (38 Years / 24·7 / 4 Communities).
 * Light-green (primary) background so it reads as its own section, distinct
 * from the dark hero above and the white TrustBar below. Numbers count up
 * when scrolled into view.
 */
export default function Stats() {
  return (
    <section className="relative overflow-hidden bg-primary">
      <div className="absolute inset-0 bg-linegrid opacity-[0.18] mix-blend-overlay" />

      <Container className="relative py-8">
        <Reveal variant="up">
          <dl className="grid grid-cols-3 gap-2 sm:gap-0 sm:divide-x sm:divide-secondary/15">
            {hero.stats.map((stat, i) => {
              const Icon = ICONS[i] || FiAward
              return (
                <div
                  key={stat.label}
                  className="flex flex-col items-center gap-2 px-2 py-3 text-center sm:flex-row sm:items-center sm:justify-start sm:gap-3 sm:px-6 sm:text-left"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-secondary/10 text-secondary-deep ring-1 ring-secondary/15 sm:h-12 sm:w-12">
                    <Icon className="h-5 w-5 sm:h-[22px] sm:w-[22px]" />
                  </span>
                  <div>
                    <dt className="text-xl font-extrabold leading-none text-secondary-deep sm:text-3xl">
                      <Counter value={stat.value} />
                    </dt>
                    <dd className="mt-1 text-[10px] font-semibold uppercase leading-tight tracking-wider text-secondary/75 sm:mt-0.5 sm:text-xs sm:tracking-wider">
                      {stat.label}
                    </dd>
                  </div>
                </div>
              )
            })}
          </dl>
        </Reveal>
      </Container>
    </section>
  )
}