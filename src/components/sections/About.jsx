import { motion } from 'framer-motion'
import { FiCheckCircle } from 'react-icons/fi'
import { about, company } from '../../data/content'
import Container from '../ui/Container'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import ImageReveal from '../ui/ImageReveal'
import Blob from '../ui/Blob'

/**
 * About — overlapping image collage + content.
 */
export default function About() {
  return (
    <section className="relative overflow-hidden bg-bg-white section-y">
      <Blob color="primary" size={320} className="left-[36%] top-0 opacity-30" />
      <Container className="relative">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
          {/* Image collage */}
          <Reveal variant="right" className="relative">
            {/* Offset accent frame */}
            <div className="absolute -left-5 -top-5 hidden h-[92%] w-[88%] rounded-3xl border-2 border-primary/60 lg:block" />
            <div className="absolute -bottom-6 -right-4 hidden h-40 w-40 rounded-3xl bg-primary-gradient lg:block" />

            {/* Main image */}
            <ImageReveal
              src={company.aboutImage}
              fallback={company.aboutFallback}
              alt="SeniorWatch caregiver helping a senior at home"
              className="relative z-10 h-[460px] lg:h-[540px]"
              rounded="rounded-3xl"
            />

            {/* Secondary overlapping image */}
            <div className="absolute -bottom-8 -left-6 z-20 hidden w-44 sm:block">
              <ImageReveal
                src={company.aboutImageSecondary}
                fallback={company.aboutFallback}
                alt="A senior couple enjoying each other's company"
                className="h-36 w-44 shadow-elevated ring-4 ring-white"
                rounded="rounded-2xl"
                delay={0.15}
              />
            </div>

            {/* Floating years badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.35, duration: 0.6 }}
              className="absolute -top-6 right-6 z-20 rounded-2xl bg-brand-gradient px-7 py-5 text-white shadow-elevated"
            >
              <p className="font-heading text-4xl font-extrabold text-primary">{company.yearsServing}</p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-primary-soft">
                Years of Care
              </p>
            </motion.div>
          </Reveal>

          {/* Content */}
          <div>
            <Reveal variant="left">
              <span className="eyebrow">
                <span className="h-px w-7 bg-secondary/40" />
                {about.eyebrow}
              </span>
            </Reveal>
            <Reveal variant="left" delay={0.05}>
              <h2 className="mt-4 text-h2 font-bold text-ink text-balance">{about.heading}</h2>
            </Reveal>
            <Reveal variant="left" delay={0.1}>
              <p className="mt-6 text-lg leading-relaxed text-ink-muted text-pretty">{about.content}</p>
            </Reveal>

            {/* Highlights */}
            <Reveal variant="left" delay={0.15}>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {about.highlights.map((h) => {
                  const Icon = h.icon
                  return (
                    <li
                      key={h.label}
                      className="flex items-center gap-3 rounded-2xl border border-secondary/10 bg-bg-mint px-4 py-3.5 transition-colors hover:border-secondary/20 hover:bg-primary/30"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-gradient text-white">
                        <Icon size={16} />
                      </span>
                      <span className="text-sm font-semibold text-ink">{h.label}</span>
                    </li>
                  )
                })}
              </ul>
            </Reveal>

            <Reveal variant="left" delay={0.2}>
              <div className="mt-10 flex flex-wrap items-center gap-5">
                <Button to={about.button.to} size="lg" withArrow>
                  {about.button.label}
                </Button>
                <div className="flex items-center gap-2 text-sm font-medium text-ink-muted">
                  <FiCheckCircle className="text-secondary" size={18} />
                  Serving 4 communities in New Brunswick
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  )
}