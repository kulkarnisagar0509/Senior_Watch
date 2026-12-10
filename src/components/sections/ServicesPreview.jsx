import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiArrowRight } from 'react-icons/fi'
import { servicesPreview } from '../../data/content'
import Container from '../ui/Container'
import Reveal from '../ui/Reveal'
import Blob from '../ui/Blob'
import SectionHeading from '../ui/SectionHeading'

/**
 * ServicesPreview — three premium image-topped cards.
 */
export default function ServicesPreview() {
  return (
    <section className="relative overflow-hidden bg-bg-mint section-y">
      <Blob color="primary" size={360} className="-left-16 top-10 opacity-50" />
      <Blob color="secondary" size={300} className="right-0 bottom-10 opacity-20" />

      <Container className="relative">
        <SectionHeading
          eyebrow="What we offer"
          title={servicesPreview.heading}
          subtitle={servicesPreview.subheading}
        />

        <div className="mt-16 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {servicesPreview.cards.map((card, i) => {
            const Icon = card.icon
            return (
              <Reveal key={card.title} variant="up" delay={i * 0.12}>
                <motion.div
                  whileHover={{ y: -10 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-secondary/10 bg-white shadow-card hover:border-secondary/20 hover:shadow-cardhover"
                >
                  {/* Image header */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={card.image}
                      alt={card.title}
                      loading="lazy"
                      onError={(e) => card.fallback && (e.currentTarget.src = card.fallback)}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-secondary/65 via-secondary/10 to-transparent" />

                    {/* Number watermark */}
                    <span className="absolute right-4 top-3 font-heading text-4xl font-extrabold text-white/40">
                      0{i + 1}
                    </span>
                  </div>

                  {/* Body */}
                  <div className="flex flex-1 flex-col p-7">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-gradient text-secondary shadow-soft transition-all duration-500 group-hover:bg-brand-gradient group-hover:text-white">
                      <Icon size={26} />
                    </div>
                    <h3 className="mt-5 text-h3 font-bold text-ink">{card.title}</h3>
                    <p className="mt-3 flex-1 text-[15px] leading-relaxed text-ink-muted">
                      {card.description}
                    </p>
                    <Link
                      to={card.button.to}
                      className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-secondary transition-colors hover:text-secondary-hover"
                    >
                      <span className="relative">
                        {card.button.label}
                        <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-secondary transition-transform duration-300 group-hover:scale-x-100" />
                      </span>
                      <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1.5" />
                    </Link>
                  </div>
                </motion.div>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}