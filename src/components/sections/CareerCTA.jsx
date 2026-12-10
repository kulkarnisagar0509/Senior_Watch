import { motion } from 'framer-motion'
import { FiCheckCircle, FiAward } from 'react-icons/fi'
import { careerCta, company } from '../../data/content'
import Container from '../ui/Container'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import ImageReveal from '../ui/ImageReveal'
import Blob from '../ui/Blob'

const benefits = [
  'Rewarding career helping seniors',
  'Fully supported team environment',
  'Classroom & on-the-job coaching',
  'PSW Apprenticeship Certificate',
]

/**
 * CareerCTA — light section with inspiring caregiver imagery + a solid
 * white benefits card. Dark text on a grey background (always readable).
 */
export default function CareerCTA() {
  return (
    <section className="relative overflow-hidden bg-bg-light section-y">
      <Blob color="primary" size={360} className="right-[2%] top-0 opacity-40" />
      <Blob color="secondary" size={300} className="-left-10 bottom-10 opacity-20" />

      <Container className="relative">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="eyebrow">
              <span className="h-px w-7 bg-secondary/40" />
              Careers
            </span>
            <h2 className="mt-4 text-h2 font-bold leading-tight text-ink text-balance">
              {careerCta.heading}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-ink-muted text-pretty">
              {careerCta.description}
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-soft text-pretty">
              {careerCta.additional}
            </p>
            <div className="mt-9">
              <Button to={careerCta.button.to} size="lg" withArrow>
                {careerCta.button.label}
              </Button>
            </div>
          </motion.div>

          {/* Image + overlapping benefits card */}
          <Reveal variant="left" className="relative">
            <ImageReveal
              src={company.careerImage}
              fallback={company.careerFallback}
              alt="SeniorWatch caregivers at work"
              className="h-[380px] w-full lg:h-[460px]"
            />

            {/* Solid white benefits card (dark text — always visible) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25, duration: 0.6 }}
              className="mt-6 w-full rounded-3xl border border-secondary/10 bg-white p-7 shadow-elevated sm:w-80 lg:absolute lg:-bottom-10 lg:left-0 lg:mt-0"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-soft">
                  <FiAward size={24} />
                </span>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wider text-secondary">
                    Why join us
                  </p>
                  <p className="font-heading text-lg font-bold text-ink">A career with purpose</p>
                </div>
              </div>

              <ul className="mt-6 space-y-3.5">
                {benefits.map((b, i) => (
                  <motion.li
                    key={b}
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.08, duration: 0.5 }}
                    className="flex items-start gap-3 text-ink"
                  >
                    <FiCheckCircle className="mt-0.5 shrink-0 text-secondary" size={18} />
                    <span className="text-sm font-semibold leading-snug">{b}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}