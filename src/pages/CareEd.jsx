import {
  FiBookOpen,
  FiAward,
  FiHeart,
  FiUsers,
  FiShield,
  FiCheckCircle,
  FiClipboard,
  FiArrowRight,
  FiMail,
  FiClock,
  FiBriefcase,
} from 'react-icons/fi'
import { careEdPage, company } from '../data/content'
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
        className={`mt-4 text-h2 font-bold text-balance ${light ? 'text-white' : 'text-ink'}`}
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
/* Goal — quote band                                                    */
/* ------------------------------------------------------------------ */
function Goal() {
  const { goal } = careEdPage
  return (
    <section className="relative overflow-hidden bg-bg-cream section-y">
      <Blob color="primary" size={300} className="left-1/2 top-0 -translate-x-1/2 opacity-30" />
      <Container className="relative">
        <Reveal variant="up" className="mx-auto max-w-3xl text-center">
          <span className="eyebrow justify-center">
            <span className="h-px w-7 bg-secondary/40" />
            {goal.heading}
          </span>
          <blockquote className="mt-5">
            <p className="font-heading text-h3 font-medium italic leading-snug text-secondary-deep text-balance">
              {goal.body}
            </p>
          </blockquote>
        </Reveal>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* About our Education                                                 */
/* ------------------------------------------------------------------ */
function About() {
  const { about } = careEdPage
  return (
    <section className="bg-bg-white section-y">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal variant="left">
            <SectionHeading eyebrow="The Learning Centre" title={about.heading} />
            <div className="mt-6 space-y-4">
              {about.paragraphs.map((p, i) => (
                <p key={i} className="leading-relaxed text-ink-muted text-pretty">
                  {p}
                </p>
              ))}
            </div>
            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-secondary/10 bg-bg-mint p-5">
              <FiBookOpen className="mt-0.5 shrink-0 text-secondary" size={18} />
              <p className="text-sm leading-relaxed text-ink text-pretty">{about.extraNote}</p>
            </div>
          </Reveal>

          <Reveal variant="right">
            <div className="grid gap-5">
              {about.features.map((f) => {
                const Icon = f.icon
                return (
                  <div
                    key={f.title}
                    className="card-premium flex items-center gap-5 p-6"
                  >
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-soft">
                      <Icon size={26} />
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-ink">{f.title}</h3>
                      <p className="mt-1 text-sm text-ink-muted">
                        Approved, instructor-led programs.
                      </p>
                    </div>
                  </div>
                )
              })}

              {/* Consider a caregiver career card */}
              <div className="relative overflow-hidden rounded-3xl bg-brand-gradient p-7 text-white shadow-elevated">
                <Blob color="white" size={180} className="-right-8 -top-8 opacity-20" />
                <div className="relative">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-primary ring-1 ring-white/20">
                    <FiUsers size={22} />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-white">
                    {careEdPage.consider.heading}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-primary-soft/85 text-pretty">
                    {careEdPage.consider.tagline}
                  </p>
                  <div className="mt-5">
                    <Button to="/careers" variant="light" size="sm" withArrow>
                      Explore careers
                    </Button>
                  </div>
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
/* Memberships + Founders                                               */
/* ------------------------------------------------------------------ */
function MembershipsFounders() {
  const { memberships, founders } = careEdPage
  return (
    <section className="bg-bg-mint section-y">
      <Container>
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <Reveal variant="left">
            <div className="h-full rounded-3xl border border-secondary/10 bg-white p-8 shadow-soft">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-soft">
                <FiShield size={22} />
              </span>
              <h2 className="mt-5 text-h3 font-bold text-ink">Accreditation & Memberships</h2>
              <p className="mt-3 leading-relaxed text-ink-muted text-pretty">
                {memberships.intro}
              </p>
              <ul className="mt-5 space-y-2.5">
                {memberships.items.map((m) => (
                  <li key={m} className="flex items-start gap-3">
                    <FiCheckCircle className="mt-0.5 shrink-0 text-secondary" size={18} />
                    <span className="text-sm font-medium text-ink">{m}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal variant="right">
            <div className="h-full rounded-3xl border border-secondary/10 bg-white p-8 shadow-soft">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-secondary">
                <FiAward size={22} />
              </span>
              <h2 className="mt-5 text-h3 font-bold text-ink">Our Founders</h2>
              <div className="mt-4 flex flex-wrap gap-3">
                <span className="rounded-full bg-bg-mint px-4 py-1.5 text-sm font-semibold text-secondary">
                  Jean E. Porter Mowatt
                </span>
                <span className="rounded-full bg-bg-mint px-4 py-1.5 text-sm font-semibold text-secondary">
                  Sharon A. O’Brien
                </span>
                <span className="rounded-full bg-bg-mint px-4 py-1.5 text-sm font-medium text-ink-soft">
                  Founded 1987
                </span>
              </div>
              <p className="mt-5 leading-relaxed text-ink-muted text-pretty">
                {founders.body}
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Pre-requisites                                                       */
/* ------------------------------------------------------------------ */
function Prerequisites() {
  const { prerequisites } = careEdPage
  return (
    <section className="bg-bg-white section-y">
      <Container>
        <Reveal variant="up">
          <SectionHeading eyebrow="Enrolment" title={prerequisites.heading} center />
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {/* PSW list — spans 2 */}
          <Reveal variant="up" className="lg:col-span-2">
            <div className="h-full rounded-3xl border border-secondary/10 bg-bg-mint p-8 shadow-soft">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-soft">
                <FiClipboard size={22} />
              </span>
              <h3 className="mt-5 text-xl font-bold text-ink">
                Personal Support Worker (PSW) Program
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted text-pretty">
                {prerequisites.intro}
              </p>
              <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                {prerequisites.psw.map((p) => (
                  <li
                    key={p}
                    className="flex items-start gap-3 rounded-2xl border border-secondary/10 bg-white px-4 py-3 shadow-soft"
                  >
                    <FiCheckCircle className="mt-0.5 shrink-0 text-secondary" size={18} />
                    <span className="text-sm font-medium text-ink">{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Foot care */}
          <Reveal variant="up" delay={0.05}>
            <div className="h-full rounded-3xl border border-secondary/10 bg-bg-mint p-8 shadow-soft">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-secondary">
                <FiHeart size={22} />
              </span>
              <h3 className="mt-5 text-xl font-bold text-ink">Foot Care Management</h3>
              <p className="mt-2 text-sm font-semibold text-secondary">
                {prerequisites.footCareLabel}
              </p>
              <ul className="mt-4 space-y-2.5">
                {prerequisites.footCare.map((p) => (
                  <li key={p} className="flex items-start gap-3">
                    <FiCheckCircle className="mt-0.5 shrink-0 text-secondary" size={18} />
                    <span className="text-sm font-medium text-ink">{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Get started                                                          */
/* ------------------------------------------------------------------ */
function GetStarted() {
  const { getStarted } = careEdPage
  return (
    <section className="relative overflow-hidden bg-secondary-deep section-y">
      <div className="absolute inset-0 bg-linegrid opacity-[0.15] mix-blend-overlay" />
      <Blob color="primary" size={320} className="-left-12 top-0 opacity-30" />
      <Container className="relative">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal variant="up">
            <span className="eyebrow justify-center text-primary">
              <span className="h-px w-7 bg-primary/50" />
              Caregiver Career Path
            </span>
          </Reveal>
          <Reveal variant="up" delay={0.05}>
            <h2 className="mt-4 text-h2 font-bold text-white text-balance">
              {getStarted.heading}
            </h2>
          </Reveal>
          <Reveal variant="up" delay={0.1}>
            <blockquote className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-7 text-left leading-relaxed text-primary-soft/85 text-pretty backdrop-blur-sm">
              {getStarted.quote}
            </blockquote>
          </Reveal>
          <Reveal variant="up" delay={0.15}>
            <div className="mt-8">
              <Button to={getStarted.cta.to} variant="light" size="lg" withArrow>
                {getStarted.cta.label}
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Workshops                                                            */
/* ------------------------------------------------------------------ */
function Workshops() {
  const { workshops } = careEdPage
  return (
    <section className="bg-bg-mint section-y">
      <Container>
        <Reveal variant="up">
          <SectionHeading
            eyebrow="Continuing Education"
            title={workshops.heading}
            sub={workshops.subheading}
            center
          />
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {workshops.items.map((w, i) => {
            const Icon = w.icon
            return (
              <Reveal variant="up" delay={i * 0.05} key={w.title}>
                <div className="card-premium flex h-full flex-col p-7">
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-secondary">
                      <Icon size={22} />
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-bg-mint px-3 py-1 text-xs font-semibold text-secondary">
                      <FiClock size={12} /> {w.duration}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-ink text-balance">{w.title}</h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-muted text-pretty">
                    {w.body}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </div>

        {/* Contact Heidi */}
        <Reveal variant="up" className="mt-10">
          <div className="flex flex-col items-center gap-4 rounded-3xl bg-brand-gradient p-7 text-center text-white shadow-elevated sm:flex-row sm:justify-between sm:text-left">
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-primary ring-1 ring-white/20">
                <FiMail size={22} />
              </span>
              <div>
                <p className="text-base font-bold text-white">{workshops.contactLabel}</p>
                <p className="mt-1 text-sm text-primary-soft/85 text-pretty">
                  {workshops.ctaNote}{' '}
                  <a
                    href={`mailto:${workshops.email}`}
                    className="font-semibold text-white underline-offset-2 hover:underline"
                  >
                    {workshops.email}
                  </a>
                </p>
              </div>
            </div>
            <Button to="/contact" variant="light" size="sm" withArrow className="shrink-0">
              Contact us
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Page                                                                 */
/* ------------------------------------------------------------------ */
export default function CareEd() {
  const { hero } = careEdPage
  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        lead={hero.lead}
        current="Care-ED"
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-primary-soft backdrop-blur-sm">
            <FiBriefcase size={15} /> {hero.tagline}
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-primary-soft backdrop-blur-sm">
            <FiBookOpen size={15} /> Established 2007
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-primary-soft backdrop-blur-sm">
            <FiAward size={15} /> Certified instructors
          </span>
        </div>
      </PageHero>

      <Goal />
      <About />
      <MembershipsFounders />
      <Prerequisites />
      <GetStarted />
      <Workshops />
    </>
  )
}