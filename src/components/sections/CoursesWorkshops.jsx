import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiArrowRight, FiPhone, FiCalendar } from 'react-icons/fi'
import { coursesWorkshops } from '../../data/content'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import Blob from '../ui/Blob'

/**
 * CoursesWorkshops — dark premium section, featured card + dense card grid.
 * Each card carries an icon chip, category tag, blurb and a date/meta badge
 * so the section reads rich rather than sparse.
 */
export default function CoursesWorkshops() {
  const [featured, ...rest] = coursesWorkshops.items

  return (
    <section className="relative overflow-hidden bg-brand-gradient text-white section-y">
      <div className="absolute inset-0 bg-dotgrid opacity-10" />
      <Blob color="primary" size={420} className="-right-24 -top-24 opacity-40" />
      <Blob color="secondary" size={360} className="-left-20 bottom-0 opacity-30" />

      <Container className="relative">
        {/* Heading row — title left, side CTA right to fill horizontal space */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow={coursesWorkshops.subheading}
            title={coursesWorkshops.heading}
            subtitle="Research-based knowledge and skill-building for career and family caregivers."
            align="left"
            tone="dark"
            className="max-w-2xl"
          />
          <Reveal variant="up" delay={0.1} className="shrink-0">
            <Link
              to="/care-ed"
              className="group inline-flex items-center gap-2 rounded-full border border-primary/30 bg-white/5 px-5 py-3 text-sm font-semibold text-primary backdrop-blur-sm transition-colors hover:border-primary/60 hover:bg-white/10"
            >
              Explore Care-Ed
              <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {/* Featured card — spans two rows on the left */}
          <Reveal variant="up" className="lg:row-span-2">
            <FeaturedCourse item={featured} />
          </Reveal>

          {/* Dense grid of the remaining courses */}
          {rest.map((item, i) => {
            const Icon = item.icon
            const number = String(i + 2).padStart(2, '0')
            const inner = (
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-sm transition-colors hover:border-primary/40 hover:bg-white/[0.08]"
              >
                {/* Top accent bar — wipes in on hover */}
                <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-primary-gradient transition-transform duration-500 group-hover:scale-x-100" />

                {/* Faded index watermark */}
                <span className="pointer-events-none absolute right-5 top-3 font-heading text-5xl font-extrabold text-white/[0.06]">
                  {number}
                </span>

                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-gradient text-secondary shadow-soft">
                    <Icon size={22} />
                  </span>
                  <span className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary">
                    {item.tag}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-bold leading-snug text-white text-balance">
                  {item.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-white/55 text-pretty">
                  {item.blurb}
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary-soft">
                    {item.href ? <FiPhone size={13} /> : <FiCalendar size={13} />}
                    {item.meta}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    {item.href ? 'Call' : 'View'}
                    <FiArrowRight />
                  </span>
                </div>
              </motion.div>
            )

            return (
              <Reveal key={`${item.title}-${i}`} variant="up" delay={i * 0.06}>
                {item.href ? (
                  <a href={item.href} className="block h-full focus-ring rounded-3xl">
                    {inner}
                  </a>
                ) : (
                  <Link to="/care-ed" className="block h-full focus-ring rounded-3xl">
                    {inner}
                  </Link>
                )}
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

function FeaturedCourse({ item }) {
  const Icon = item.icon
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="group relative flex h-full flex-col justify-between overflow-hidden rounded-4xl bg-primary-gradient p-9 text-secondary-deep shadow-glow"
    >
      {/* Depth layer */}
      <Blob color="white" size={220} className="-right-12 -top-12 opacity-30" />
      <span className="pointer-events-none absolute right-6 top-3 font-heading text-7xl font-extrabold text-secondary/10">
        01
      </span>

      <div className="relative">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-primary">
            Featured
          </span>
          <span className="inline-flex items-center rounded-full border border-secondary/25 bg-secondary/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-secondary-deep">
            {item.tag}
          </span>
        </div>

        <div className="mt-9 flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary text-primary shadow-soft">
          <Icon size={30} />
        </div>

        <h3 className="mt-7 text-3xl font-extrabold leading-tight text-secondary-deep text-balance">
          {item.title}
        </h3>
        <p className="mt-4 text-base leading-relaxed text-secondary/80 text-pretty">
          {item.blurb}
        </p>
      </div>

      <div className="relative">
        {/* Enrolment meta block */}
        <div className="mt-9 flex items-center gap-4 rounded-2xl bg-secondary/10 px-5 py-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
            <FiPhone size={18} />
          </span>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-secondary/60">
              To Register
            </p>
            <p className="text-sm font-bold text-secondary-deep">{item.meta}</p>
          </div>
        </div>

        <div className="mt-5">
          {item.href ? (
            <a
              href={item.href}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-secondary px-6 py-3.5 text-sm font-semibold text-primary transition-colors hover:bg-secondary-deep sm:w-auto"
            >
              <FiPhone size={15} /> Call to Register
            </a>
          ) : (
            <Link
              to="/care-ed"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-secondary px-6 py-3.5 text-sm font-semibold text-primary transition-colors hover:bg-secondary-deep sm:w-auto"
            >
              View Details <FiArrowRight />
            </Link>
          )}
        </div>
      </div>
    </motion.div>
  )
}