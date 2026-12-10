import {
  FiCheckCircle,
  FiArrowRight,
  FiMail,
  FiClock,
  FiShield,
  FiBookOpen,
  FiNavigation,
  FiChevronRight,
  FiActivity,
  FiUsers,
} from 'react-icons/fi'
import { servicesPage, company } from '../data/content'
import PageHero from '../components/ui/PageHero'
import Container from '../components/ui/Container'
import Reveal from '../components/ui/Reveal'
import Button from '../components/ui/Button'
import Blob from '../components/ui/Blob'

/* ------------------------------------------------------------------ */
/* Shared heading                                                      */
/* ------------------------------------------------------------------ */
function SectionHeading({ eyebrow, title, sub, center = false, light = false }) {
  return (
    <div className={`max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && (
        <span className={`eyebrow ${light ? 'text-primary' : ''}`}>
          <span className="h-px w-7 bg-current opacity-40" />
          {eyebrow}
        </span>
      )}
      <h2
        className={`mt-4 text-h2 font-bold text-balance ${
          light ? 'text-white' : 'text-ink'
        }`}
      >
        {title}
      </h2>
      {sub && (
        <p
          className={`mt-4 text-lg text-pretty ${
            light ? 'text-primary-soft/85' : 'text-ink-muted'
          }`}
        >
          {sub}
        </p>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Intro                                                                */
/* ------------------------------------------------------------------ */
function Intro() {
  const { intro } = servicesPage
  return (
    <section className="bg-bg-white section-y">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal variant="left">
            <SectionHeading eyebrow="Compassionate Home Care" title="A full continuum of care" />
            <div className="mt-6 space-y-4">
              {intro.paragraphs.map((p, i) => (
                <p key={i} className="leading-relaxed text-ink-muted text-pretty">
                  {p}
                </p>
              ))}
            </div>
          </Reveal>

          <Reveal variant="right">
            <div className="relative h-full overflow-hidden rounded-3xl bg-brand-gradient p-8 text-white shadow-elevated">
              <Blob color="white" size={220} className="-right-10 -top-10 opacity-20" />
              <div className="relative">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-primary ring-1 ring-white/20">
                  <FiBookOpen size={22} />
                </span>
                <h3 className="mt-5 text-xl font-bold text-white">Trained & continuously upgraded</h3>
                <p className="mt-3 leading-relaxed text-primary-soft/85 text-pretty">
                  {intro.note}
                </p>
                <div className="mt-6">
                  <Button to={intro.careEdCta.to} variant="light" size="sm" withArrow>
                    {intro.careEdCta.label}
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Services band + grid                                                 */
/* ------------------------------------------------------------------ */
function ServicesGrid() {
  const { servicesBand, services } = servicesPage
  return (
    <section className="bg-bg-mint section-y">
      <Container>
        <Reveal variant="up">
          <SectionHeading
            eyebrow={servicesBand.eyebrow}
            title={servicesBand.title}
            sub={servicesBand.sub}
            center
          />
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = s.icon
            return (
              <Reveal variant="up" delay={(i % 3) * 0.05} key={s.title}>
                <div className="card-premium group h-full p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-secondary transition-colors duration-300 group-hover:bg-brand-gradient group-hover:text-white">
                    <Icon size={22} />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-ink text-balance">{s.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted text-pretty">
                    {s.body}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Senior Care Consultations                                            */
/* ------------------------------------------------------------------ */
function Consultations() {
  const { consultations } = servicesPage
  return (
    <section className="bg-bg-white section-y">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal variant="left">
            <SectionHeading eyebrow="Guidance & Planning" title={consultations.heading} />
            <p className="mt-6 leading-relaxed text-ink-muted text-pretty">
              Selecting the right service can make a big difference. A Senior Watch®
              professional helps you assess needs and tailor the right plan.
            </p>
          </Reveal>

          <Reveal variant="right">
            <ul className="grid gap-3 sm:grid-cols-2">
              {consultations.items.map((c) => (
                <li
                  key={c}
                  className="flex items-start gap-3 rounded-2xl border border-secondary/10 bg-bg-mint px-5 py-4 shadow-soft"
                >
                  <FiCheckCircle className="mt-0.5 shrink-0 text-secondary" size={18} />
                  <span className="text-sm font-medium leading-snug text-ink">{c}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* SWIFT — pre-planning                                                 */
/* ------------------------------------------------------------------ */
function Swift() {
  const { swift } = servicesPage
  return (
    <section className="relative overflow-hidden bg-secondary-deep section-y">
      <div className="absolute inset-0 bg-linegrid opacity-[0.15] mix-blend-overlay" />
      <Blob color="primary" size={340} className="-left-12 top-0 opacity-30" />
      <Blob color="secondary" size={260} className="-right-10 bottom-0 opacity-40" />
      <Container className="relative">
        <Reveal variant="up">
          <span className="eyebrow text-primary">
            <span className="h-px w-7 bg-primary/50" />
            {swift.eyebrow}
          </span>
          <h2 className="mt-4 max-w-3xl text-h2 font-bold text-white text-balance">
            {swift.title}
          </h2>
        </Reveal>

        <Reveal variant="up" delay={0.05}>
          <p className="mt-6 max-w-3xl rounded-3xl border border-white/10 bg-white/5 p-6 leading-relaxed text-primary-soft/85 text-pretty backdrop-blur-sm">
            {swift.scenario}
          </p>
        </Reveal>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {swift.audiences.map((a, i) => (
            <Reveal variant="up" delay={0.1 + i * 0.05} key={a.title}>
              <div className="h-full rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-primary ring-1 ring-primary/20">
                  <FiNavigation size={20} />
                </span>
                <h3 className="mt-5 text-lg font-bold text-white">{a.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-primary-soft/80 text-pretty">
                  {a.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal variant="up" delay={0.2}>
          <div className="mt-8 flex flex-col items-start gap-4 rounded-3xl bg-primary-gradient p-7 text-secondary-deep sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-secondary">
                {swift.closing}
              </p>
              <p className="mt-2 text-sm text-secondary-deep/80 text-pretty">
                {swift.emailNote}{' '}
                <a
                  href={`mailto:${swift.email}`}
                  className="font-semibold text-secondary underline-offset-2 hover:underline"
                >
                  {swift.email}
                </a>
              </p>
            </div>
            <Button to="/contact" variant="light" size="sm" withArrow className="shrink-0">
              Subscribe to SWIFT
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Workshops & Community presentations                                  */
/* ------------------------------------------------------------------ */
function Workshops() {
  const { workshops, community } = servicesPage
  return (
    <section className="bg-bg-mint section-y">
      <Container>
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          {/* Workshops */}
          <Reveal variant="left">
            <div className="h-full rounded-3xl border border-secondary/10 bg-white p-8 shadow-soft">
              <SectionHeading eyebrow={workshops.eyebrow} title={workshops.heading} />
              <p className="mt-4 leading-relaxed text-ink-muted text-pretty">
                {workshops.intro}
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {workshops.topics.map((t) => (
                  <li
                    key={t}
                    className="flex items-center gap-2 rounded-full border border-secondary/15 bg-bg-mint px-4 py-2 text-sm font-medium text-ink"
                  >
                    <FiCheckCircle className="text-secondary" size={15} /> {t}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex items-start gap-3 rounded-2xl border border-secondary/10 bg-bg-mint px-5 py-4">
                <FiMail className="mt-0.5 shrink-0 text-secondary" size={18} />
                <p className="text-sm leading-relaxed text-ink text-pretty">
                  {workshops.contactNote}{' '}
                  <a
                    href={`mailto:${company.email}`}
                    className="font-semibold text-secondary underline-offset-2 hover:underline"
                  >
                    {company.email}
                  </a>
                </p>
              </div>
            </div>
          </Reveal>

          {/* Community presentations */}
          <Reveal variant="right">
            <div className="relative h-full overflow-hidden rounded-3xl bg-brand-gradient p-8 text-white shadow-elevated">
              <Blob color="white" size={220} className="-right-10 -top-10 opacity-20" />
              <div className="relative">
                <span className="inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary ring-1 ring-white/20">
                  {community.label}
                </span>
                <p className="mt-4 eyebrow text-primary">
                  <span className="h-px w-7 bg-primary/50" />
                  {community.eyebrow}
                </p>
                <h3 className="mt-3 text-h3 font-bold text-white text-balance">
                  {community.title}
                </h3>
                <p className="mt-4 leading-relaxed text-primary-soft/85 text-pretty">
                  {community.body}
                </p>
                <div className="mt-6">
                  <Button to="/contact" variant="light" size="sm" withArrow>
                    Request a presentation
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* End-of-Life Care                                                     */
/* ------------------------------------------------------------------ */
function EndOfLife() {
  const { endOfLife } = servicesPage
  return (
    <section className="bg-bg-white section-y">
      <Container>
        <Reveal variant="up">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center rounded-full bg-primary/60 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-secondary-deep">
              {endOfLife.label}
            </span>
            <p className="mt-4 eyebrow justify-center">
              <span className="h-px w-7 bg-secondary/40" />
              {endOfLife.eyebrow}
            </p>
            <h2 className="mt-3 text-h2 font-bold text-ink text-balance">
              {endOfLife.title}
            </h2>
            <p className="mt-5 leading-relaxed text-ink-muted text-pretty">
              {endOfLife.intro}
            </p>
          </div>
        </Reveal>

        <div className="mx-auto mt-10 max-w-3xl">
          <Reveal variant="up">
            <blockquote className="relative rounded-3xl border border-secondary/10 bg-bg-mint p-8 text-center shadow-soft">
              <span className="font-heading text-6xl leading-none text-secondary/20" aria-hidden>
                &ldquo;
              </span>
              <p className="-mt-6 font-heading text-h3 font-medium italic leading-snug text-secondary-deep text-balance">
                {endOfLife.quote}
              </p>
              <footer className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-secondary">
                {endOfLife.cite}
              </footer>
            </blockquote>
          </Reveal>

          <Reveal variant="up" delay={0.05}>
            <p className="mt-6 leading-relaxed text-ink-muted text-pretty">
              {endOfLife.reflection}
            </p>
          </Reveal>

          <Reveal variant="up" delay={0.1}>
            <p className="mt-6 text-sm font-semibold uppercase tracking-[0.14em] text-secondary">
              These sessions challenge participants to address:
            </p>
            <ol className="mt-4 space-y-3">
              {endOfLife.questions.map((q, i) => (
                <li
                  key={q}
                  className="flex items-start gap-3 rounded-2xl border border-secondary/10 bg-white px-5 py-4 shadow-soft"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-gradient text-xs font-bold text-white">
                    {i + 1}
                  </span>
                  <span className="text-sm font-medium leading-snug text-ink text-pretty">
                    {q}
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal variant="up" delay={0.15}>
            <div className="mt-8 flex flex-col items-center gap-5 rounded-3xl bg-brand-gradient p-7 text-center text-white shadow-elevated sm:flex-row sm:justify-between sm:text-left">
              <p className="text-sm leading-relaxed text-primary-soft/85 text-pretty">
                {endOfLife.contactNote}{' '}
                <a
                  href={`mailto:${endOfLife.email}`}
                  className="font-semibold text-white underline-offset-2 hover:underline"
                >
                  {endOfLife.email}
                </a>
              </p>
              <Button to="/contact" variant="light" size="sm" withArrow className="shrink-0">
                Sign up
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Closing CTA                                                         */
/* ------------------------------------------------------------------ */
function ClosingCTA() {
  return (
    <section className="bg-bg-mint section-y">
      <Container>
        <Reveal variant="up">
          <div className="relative overflow-hidden rounded-[2rem] bg-brand-gradient px-8 py-14 text-center shadow-elevated sm:px-12">
            <Blob color="white" size={260} className="-right-10 -top-10 opacity-20" />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-h2 font-bold text-white text-balance">
                Ready to arrange care for your family?
              </h2>
              <p className="mt-4 text-primary-soft/85">
                Speak with our care team to build a personalized care plan — available
                24/7 across Atlantic Canada.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Button to="/contact" variant="light" size="lg" withArrow>
                  Contact Us
                </Button>
                <a
                  href={company.phoneLocalHref}
                  className="inline-flex items-center gap-2 rounded-full border border-white/40 px-8 py-4 text-base font-semibold text-white transition-colors hover:bg-white hover:text-secondary"
                >
                  <FiClock size={18} /> 24/7 · {company.phoneLocal}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Page                                                                 */
/* ------------------------------------------------------------------ */
export default function Services() {
  const { hero } = servicesPage
  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        lead={hero.lead}
        current="Services"
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-primary-soft backdrop-blur-sm">
            <FiClock size={15} /> 1 hour to 24/7 coverage
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-primary-soft backdrop-blur-sm">
            <FiShield size={15} /> Screened, trained, bonded & insured
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-primary-soft backdrop-blur-sm">
            <FiUsers size={15} /> Personalized care plans
          </span>
        </div>
      </PageHero>

      <Intro />
      <ServicesGrid />
      <Consultations />
      <Swift />
      <Workshops />
      <EndOfLife />
      <ClosingCTA />
    </>
  )
}