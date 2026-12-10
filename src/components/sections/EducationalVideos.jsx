import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiPlayCircle, FiArrowRight } from 'react-icons/fi'
import { educationalVideos, company } from '../../data/content'
import Container from '../ui/Container'
import Button from '../ui/Button'
import Reveal from '../ui/Reveal'
import ImageReveal from '../ui/ImageReveal'
import Blob from '../ui/Blob'

/**
 * EducationalVideos — image-led editorial layout with "How-To" cards.
 */
export default function EducationalVideos() {
  return (
    <section className="relative overflow-hidden bg-bg-cream section-y">
      <div className="absolute inset-0 bg-dotgrid opacity-60" />
      <Blob color="secondary" size={320} className="right-[5%] top-12 opacity-20" />

      <Container className="relative">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          {/* Feature image */}
          <Reveal variant="right" className="relative">
            <ImageReveal
              src={company.educationImage}
              fallback={company.aboutFallback}
              alt="Care-Ed learning — caregivers building skills"
              className="h-[380px] w-full shadow-elevated sm:h-[460px]"
            />
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-secondary/60 via-transparent to-transparent" />
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="absolute bottom-6 left-6 right-6 flex items-center justify-between gap-4 rounded-2xl glass px-5 py-4"
            >
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-primary">
                  Care-Ed Learning Center
                </p>
                <p className="mt-1 text-sm font-semibold text-white">
                  Research-based skill building
                </p>
              </div>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-secondary">
                <FiPlayCircle size={20} />
              </span>
            </motion.div>
          </Reveal>

          {/* Heading + cards */}
          <div>
            <Reveal variant="left">
              <span className="eyebrow">
                <span className="h-px w-7 bg-secondary/40" />
                Care-Ed Resources
              </span>
            </Reveal>
            <Reveal variant="left" delay={0.05}>
              <h2 className="mt-4 text-h2 font-bold text-ink text-balance">{educationalVideos.heading}</h2>
            </Reveal>
            <Reveal variant="left" delay={0.1}>
              <p className="mt-5 text-lg leading-relaxed text-ink-muted text-pretty">
                Practical, step-by-step guidance from our care experts — for family and professional
                caregivers alike.
              </p>
            </Reveal>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {educationalVideos.cards.map((card, i) => (
                <Reveal key={card.lesson} variant="up" delay={0.1 + i * 0.1}>
                  <motion.div
                    whileHover={{ y: -6 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className="group h-full overflow-hidden rounded-3xl border border-secondary/10 bg-white shadow-card hover:border-secondary/20 hover:shadow-cardhover"
                  >
                    {/* Poster */}
                    <div className="relative h-44 overflow-hidden">
                      <img
                        src={card.image}
                        alt={card.title}
                        loading="lazy"
                        onError={(e) => card.fallback && (e.currentTarget.src = card.fallback)}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-secondary/75 via-secondary/15 to-transparent" />
                      <span className="absolute left-4 top-4 rounded-full bg-secondary px-3 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-soft">
                        {card.lesson}
                      </span>
                      {/* Play affordance */}
                      <span className="absolute inset-0 flex items-center justify-center">
                        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-secondary shadow-elevated ring-4 ring-white/40 transition-all duration-300 group-hover:bg-brand-gradient group-hover:text-white group-hover:scale-110">
                          <FiPlayCircle size={26} />
                        </span>
                      </span>
                    </div>
                    {/* Body + CTA */}
                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="text-base font-bold leading-snug text-ink">{card.title}</h3>
                      <Link
                        to={card.button.to}
                        className="group/btn mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-brand-gradient px-5 py-2.5 text-sm font-semibold text-white shadow-soft transition-all duration-300 hover:shadow-glow focus-ring"
                      >
                        <FiPlayCircle
                          size={16}
                          className="transition-transform duration-300 group-hover/btn:scale-110"
                        />
                        {card.button.label}
                        <FiArrowRight
                          size={15}
                          className="transition-transform duration-300 group-hover/btn:translate-x-1"
                        />
                      </Link>
                    </div>
                  </motion.div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <Reveal variant="up" delay={0.15}>
          <div className="mt-14 flex justify-center">
            <Button to={educationalVideos.bottomCta.to} variant="secondary" size="lg" withArrow>
              {educationalVideos.bottomCta.label}
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}