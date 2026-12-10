import { Link } from 'react-router-dom'
import { FiChevronRight } from 'react-icons/fi'
import Container from './Container'
import Reveal from './Reveal'
import Blob from './Blob'

/**
 * PageHero — reusable inner-page header.
 * Dark-green gradient band with breadcrumb, eyebrow, title, lead and an
 * optional children slot (e.g. a credential strip). Used by /about and all
 * future inner pages for a consistent first impression.
 */
export default function PageHero({ eyebrow, title, lead, current, children }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-secondary-deep via-secondary to-secondary-deep">
      <div className="absolute inset-0 bg-linegrid opacity-[0.18] mix-blend-overlay" />
      <Blob color="primary" size={360} className="-left-12 -top-10 opacity-30" />
      <Blob color="secondary" size={300} className="-right-12 bottom-0 opacity-40" />

      <Container className="relative py-16 sm:py-20 lg:py-24">
        {current && (
          <Reveal variant="up">
            <nav className="mb-6 flex items-center gap-2 text-xs font-medium text-primary-soft/70">
              <Link to="/" className="transition-colors hover:text-white">
                Home
              </Link>
              <FiChevronRight size={12} className="text-primary-soft/50" />
              <span className="text-primary">{current}</span>
            </nav>
          </Reveal>
        )}

        <Reveal variant="up" delay={0.05}>
          <span className="eyebrow text-primary">
            <span className="h-px w-7 bg-primary/50" />
            {eyebrow}
          </span>
        </Reveal>

        <Reveal variant="up" delay={0.1}>
          <h1 className="mt-4 text-display font-bold text-white text-balance">{title}</h1>
        </Reveal>

        {lead && (
          <Reveal variant="up" delay={0.15}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-primary-soft/85 text-pretty">
              {lead}
            </p>
          </Reveal>
        )}

        {children && <Reveal variant="up" delay={0.2}>{children}</Reveal>}
      </Container>
    </section>
  )
}