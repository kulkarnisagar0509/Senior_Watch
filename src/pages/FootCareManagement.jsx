import {
  FiActivity,
  FiAward,
  FiCheckCircle,
  FiMapPin,
  FiPhone,
  FiMail,
  FiExternalLink,
  FiUsers,
  FiBookOpen,
  FiAlertCircle,
  FiCalendar,
  FiStar,
  FiNavigation,
} from 'react-icons/fi'
import { footCarePage, company } from '../data/content'
import PageHero from '../components/ui/PageHero'
import Container from '../components/ui/Container'
import Reveal from '../components/ui/Reveal'
import Button from '../components/ui/Button'
import Blob from '../components/ui/Blob'

/* ------------------------------------------------------------------ */
/* Shared heading                                                      */
/* ------------------------------------------------------------------ */
function SectionHeading({ eyebrow, title, sub, center = false }) {
  return (
    <div className={`max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && (
        <span className="eyebrow">
          <span className="h-px w-7 bg-current opacity-40" />
          {eyebrow}
        </span>
      )}
      <h2 className="mt-4 text-h2 font-bold text-ink text-balance">{title}</h2>
      {sub && <p className="mt-4 text-lg text-ink-muted text-pretty">{sub}</p>}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Intro                                                                */
/* ------------------------------------------------------------------ */
function Intro() {
  const { intro } = footCarePage
  return (
    <section className="bg-bg-white section-y">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal variant="left">
            <SectionHeading eyebrow="For Nurses" title="Foot Care Training Options" />
            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-primary/40 bg-primary/30 p-5">
              <span className="rounded-full bg-brand-gradient px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                {intro.newBadge}
              </span>
              <p className="text-sm font-medium leading-relaxed text-ink text-pretty">
                {intro.newLine}
              </p>
            </div>
            <div className="mt-5 space-y-4">
              {intro.paragraphs.map((p, i) => (
                <p key={i} className="leading-relaxed text-ink-muted text-pretty">
                  {p}
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal variant="right">
            <div className="relative overflow-hidden rounded-3xl bg-brand-gradient p-9 text-white shadow-elevated">
              <Blob color="white" size={220} className="-right-10 -top-10 opacity-20" />
              <div className="relative">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-primary ring-1 ring-white/20">
                  <FiActivity size={26} />
                </span>
                <h3 className="mt-5 text-2xl font-bold text-white text-balance">
                  Speak with our team
                </h3>
                <p className="mt-3 leading-relaxed text-primary-soft/85 text-pretty">
                  Call us for course options, dates, and registration details.
                </p>
                <a
                  href={company.phoneLocalHref}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-base font-semibold text-secondary shadow-soft transition-all hover:shadow-glow"
                >
                  <FiPhone size={18} /> {company.phoneLocal}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Basic & Advanced                                                     */
/* ------------------------------------------------------------------ */
function BasicAdvanced() {
  const { basicAdvanced } = footCarePage
  return (
    <section className="bg-bg-mint section-y">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal variant="left">
            <SectionHeading eyebrow="Course Offering" title={basicAdvanced.heading} />
            <p className="mt-6 leading-relaxed text-ink-muted text-pretty">{basicAdvanced.body}</p>
          </Reveal>

          <Reveal variant="right">
            <div className="card-premium flex items-center gap-5 p-7">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary text-secondary">
                <FiBookOpen size={26} />
              </span>
              <div>
                <p className="text-sm text-ink-muted">
                  Equip yourself with professional-grade foot care supplies.
                </p>
                <Button to={basicAdvanced.storeCta.to} size="sm" withArrow className="mt-3">
                  {basicAdvanced.storeCta.label}
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Practicum                                                            */
/* ------------------------------------------------------------------ */
function Practicum() {
  const { practicum, cancellation } = footCarePage
  return (
    <section className="bg-bg-white section-y">
      <Container>
        <Reveal variant="up">
          <SectionHeading eyebrow={practicum.sessionLabel} title={practicum.heading} center />
        </Reveal>

        <div className="mx-auto mt-12 max-w-3xl">
          <Reveal variant="up">
            <div className="card-premium overflow-hidden">
              <div className="flex flex-col gap-6 p-8 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-4">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-soft">
                    <FiUsers size={26} />
                  </span>
                  <div>
                    <h3 className="text-xl font-bold text-ink">{practicum.sessionTitle}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted text-pretty">
                      {practicum.body}
                    </p>
                  </div>
                </div>
                <div className="shrink-0 rounded-2xl bg-bg-mint px-5 py-3 text-center">
                  <p className="font-heading text-lg font-bold text-secondary">
                    {practicum.price}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal variant="up" delay={0.05} className="mt-6">
            <div className="flex items-start gap-3 rounded-2xl border border-secondary/15 bg-bg-mint px-5 py-4">
              <FiAlertCircle className="mt-0.5 shrink-0 text-secondary" size={18} />
              <p className="text-sm leading-relaxed text-ink text-pretty">
                <span className="font-bold text-secondary">{cancellation.heading}: </span>
                {cancellation.body}
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Next course sessions                                                 */
/* ------------------------------------------------------------------ */
function NextCourse() {
  const { nextCourse } = footCarePage
  return (
    <section className="bg-bg-mint section-y">
      <Container>
        <Reveal variant="up">
          <SectionHeading
            eyebrow={nextCourse.eyebrow}
            title={nextCourse.heading}
            sub={nextCourse.locationLine}
            center
          />
        </Reveal>

        {/* Session date cards */}
        <div className="mx-auto mt-10 grid max-w-3xl gap-5 sm:grid-cols-2">
          {nextCourse.sessions.map((s, i) => (
            <Reveal variant="up" delay={i * 0.05} key={s.dates}>
              <div className="card-premium flex items-center gap-5 p-6">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-soft">
                  <FiCalendar size={24} />
                </span>
                <div>
                  <p className="text-base font-bold text-ink">{s.dates}</p>
                  <p className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-primary/50 px-3 py-0.5 text-xs font-semibold text-secondary-deep">
                    <FiStar size={11} /> {s.seats}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mx-auto mt-12 max-w-5xl">
          <Reveal variant="up">
            <div className="grid items-start gap-6 rounded-3xl border border-secondary/10 bg-white p-8 shadow-card lg:grid-cols-3">
              {/* Price */}
              <div className="rounded-2xl bg-bg-mint p-6 text-center">
                <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
                  {nextCourse.priceLabel}
                </p>
                <p className="mt-2 font-heading text-2xl font-bold text-ink">
                  {nextCourse.price}
                </p>
              </div>

              {/* Location */}
              <div className="lg:col-span-2">
                <p className="flex items-center gap-2 text-sm font-bold text-ink">
                  <FiMapPin className="text-secondary" size={18} />
                  {nextCourse.location.name}
                </p>
                <p className="mt-1 text-sm text-ink-muted">{nextCourse.location.address}</p>
                <div className="mt-3 flex flex-wrap gap-4 text-sm">
                  <a
                    href={nextCourse.location.phoneHref}
                    className="inline-flex items-center gap-2 font-medium text-ink transition-colors hover:text-secondary"
                  >
                    <FiPhone size={15} /> {nextCourse.location.phone}
                  </a>
                  <a
                    href={nextCourse.location.tollFreeHref}
                    className="inline-flex items-center gap-2 font-medium text-ink transition-colors hover:text-secondary"
                  >
                    <FiPhone size={15} /> {nextCourse.location.tollFree}
                  </a>
                  <a
                    href={nextCourse.location.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 font-medium text-secondary transition-colors hover:text-secondary-hover"
                  >
                    <FiExternalLink size={15} /> {nextCourse.location.website}
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Presenters + includes */}
        <div className="mx-auto mt-6 grid max-w-5xl gap-6 lg:grid-cols-2">
          <Reveal variant="up">
            <div className="h-full rounded-3xl border border-secondary/10 bg-white p-7 shadow-card">
              <h3 className="flex items-center gap-2 text-lg font-bold text-ink">
                <FiUsers className="text-secondary" size={20} /> Presenters
              </h3>
              <ul className="mt-4 space-y-3">
                {nextCourse.presenters.map((p) => (
                  <li key={p.name} className="rounded-2xl border border-secondary/10 bg-bg-mint px-4 py-3">
                    <p className="text-sm font-bold text-ink">{p.name}</p>
                    <p className="mt-0.5 text-xs text-ink-muted">{p.title}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal variant="up" delay={0.05}>
            <div className="h-full rounded-3xl border border-secondary/10 bg-white p-7 shadow-card">
              <h3 className="flex items-center gap-2 text-lg font-bold text-ink">
                <FiAward className="text-secondary" size={20} /> {nextCourse.includesLabel}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {nextCourse.includes.map((it) => (
                  <li key={it} className="flex items-start gap-3">
                    <FiCheckCircle className="mt-0.5 shrink-0 text-secondary" size={17} />
                    <span className="text-sm font-medium text-ink">{it}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Practicum note */}
        <Reveal variant="up" className="mx-auto mt-6 max-w-5xl">
          <p className="rounded-3xl border border-secondary/10 bg-white p-7 text-sm leading-relaxed text-ink-muted text-pretty shadow-card">
            {nextCourse.practicumNote}
          </p>
        </Reveal>

        {/* Accommodations */}
        <Reveal variant="up" className="mx-auto mt-6 max-w-5xl">
          <div className="flex flex-col items-start gap-4 rounded-3xl bg-brand-gradient p-7 text-white shadow-elevated sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <FiNavigation className="mt-0.5 shrink-0 text-primary" size={20} />
              <div>
                <p className="text-sm font-bold text-white">{nextCourse.accommodationsLabel}</p>
                <p className="mt-1 text-sm text-primary-soft/85 text-pretty">
                  {nextCourse.accommodationsNote}
                </p>
              </div>
            </div>
            <a
              href={nextCourse.location.href}
              target="_blank"
              rel="noreferrer"
              className="shrink-0 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-secondary shadow-soft transition-all hover:shadow-glow"
            >
              Book at Holiday Inn Express <FiExternalLink size={15} />
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Register / contact Heidi                                            */
/* ------------------------------------------------------------------ */
function Register() {
  const { register } = footCarePage
  return (
    <section className="relative overflow-hidden bg-secondary-deep section-y">
      <div className="absolute inset-0 bg-linegrid opacity-[0.15] mix-blend-overlay" />
      <Blob color="primary" size={320} className="-left-12 top-0 opacity-30" />
      <Container className="relative">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal variant="up">
            <span className="eyebrow justify-center text-primary">
              <span className="h-px w-7 bg-primary/50" />
              Registration
            </span>
          </Reveal>
          <Reveal variant="up" delay={0.05}>
            <h2 className="mt-4 text-h2 font-bold text-white text-balance">
              {register.heading}
            </h2>
          </Reveal>
          <Reveal variant="up" delay={0.1}>
            <p className="mt-3 font-heading text-lg font-semibold text-primary">{register.who}</p>
          </Reveal>
          <Reveal variant="up" delay={0.15}>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
              <a
                href={company.phoneLocalHref}
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-base font-semibold text-secondary shadow-soft transition-all hover:shadow-glow"
              >
                <FiPhone size={18} /> {company.phoneLocal}
              </a>
              <a
                href={company.phoneTollFreeHref}
                className="inline-flex items-center gap-2 rounded-full border border-white/40 px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-white hover:text-secondary"
              >
                <FiPhone size={18} /> Toll Free {company.phoneTollFree}
              </a>
              <a
                href={`mailto:${register.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/40 px-7 py-3.5 text-base font-semibold text-white transition-colors hover:bg-white hover:text-secondary"
              >
                <FiMail size={18} /> {register.email}
              </a>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Participants comments                                                */
/* ------------------------------------------------------------------ */
function Comments() {
  const { comments } = footCarePage
  return (
    <section className="bg-bg-white section-y">
      <Container>
        <Reveal variant="up">
          <div className="mx-auto max-w-3xl rounded-3xl border border-secondary/10 bg-bg-mint p-10 text-center shadow-soft">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-soft">
              <FiStar size={26} />
            </span>
            <h2 className="mt-6 text-h2 font-bold text-ink text-balance">{comments.heading}</h2>
            <p className="mt-4 leading-relaxed text-ink-muted text-pretty">
              {comments.placeholder}
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Page                                                                 */
/* ------------------------------------------------------------------ */
export default function FootCareManagement() {
  const { hero } = footCarePage
  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        lead={hero.lead}
        current="Foot Care Management"
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-primary-soft backdrop-blur-sm">
            <FiActivity size={15} /> Hands-on practicum
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-primary-soft backdrop-blur-sm">
            <FiUsers size={15} /> For licensed nurses
          </span>
        </div>
      </PageHero>

      <Intro />
      <BasicAdvanced />
      <Practicum />
      <NextCourse />
      <Register />
      <Comments />
    </>
  )
}