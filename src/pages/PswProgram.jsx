import {
  FiCheckCircle,
  FiArrowRight,
  FiMail,
  FiPhone,
  FiAward,
  FiClipboard,
  FiUsers,
  FiAlertCircle,
  FiInfo,
} from 'react-icons/fi'
import { pswProgramPage, company } from '../data/content'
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
/* Contact Heidi block (reused)                                         */
/* ------------------------------------------------------------------ */
function ContactHeidi({ variant = 'light' }) {
  const dark = variant === 'dark'
  const card = dark
    ? 'rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm'
    : 'rounded-3xl border border-secondary/10 bg-bg-mint p-7 shadow-soft'
  return (
    <div className={card}>
      <p
        className={`text-sm font-semibold uppercase tracking-[0.16em] ${
          dark ? 'text-primary' : 'text-secondary'
        }`}
      >
        Contact Heidi
      </p>
      <p
        className={`mt-2 text-sm leading-relaxed ${
          dark ? 'text-primary-soft/85' : 'text-ink-muted'
        }`}
      >
        For more information & to register:
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <a
          href={company.phoneLocalHref}
          className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors ${
            dark
              ? 'bg-white text-secondary hover:bg-primary'
              : 'bg-brand-gradient text-white hover:shadow-glow'
          }`}
        >
          <FiPhone size={15} /> {company.phoneLocal}
        </a>
        <a
          href={company.phoneTollFreeHref}
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors ${
            dark
              ? 'border-white/30 text-white hover:bg-white/10'
              : 'border-secondary/25 text-secondary hover:bg-secondary hover:text-white'
          }`}
        >
          <FiPhone size={15} /> Toll Free {company.phoneTollFree}
        </a>
      </div>
      <a
        href={company.emailHref}
        className={`mt-3 inline-flex items-center gap-2 text-sm font-semibold transition-colors ${
          dark ? 'text-primary hover:text-white' : 'text-secondary hover:text-secondary-hover'
        }`}
      >
        <FiMail size={15} /> {company.email}
      </a>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Overview                                                             */
/* ------------------------------------------------------------------ */
function Overview() {
  const { overview } = pswProgramPage
  return (
    <section className="bg-bg-white section-y">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal variant="left">
            <SectionHeading eyebrow="Program Overview" title="A standardized NB curriculum" />
            <div className="mt-6 space-y-4">
              {overview.paragraphs.map((p, i) => (
                <p key={i} className="leading-relaxed text-ink-muted text-pretty">
                  {p}
                </p>
              ))}
            </div>
            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-secondary/15 bg-bg-mint p-5">
              <FiAward className="mt-0.5 shrink-0 text-secondary" size={18} />
              <p className="text-sm font-medium leading-relaxed text-ink text-pretty">
                {overview.passLine}
              </p>
            </div>
          </Reveal>

          <Reveal variant="right">
            <div className="relative overflow-hidden rounded-3xl bg-brand-gradient p-9 text-white shadow-elevated">
              <Blob color="white" size={220} className="-right-10 -top-10 opacity-20" />
              <div className="relative">
                <div className="grid grid-cols-3 gap-4">
                  {overview.stats.map((s) => (
                    <div
                      key={s.label}
                      className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center backdrop-blur-sm"
                    >
                      <p className="font-heading text-2xl font-bold text-white sm:text-3xl">
                        {s.value}
                      </p>
                      <p className="mt-1 text-[11px] font-medium uppercase tracking-wider text-primary-soft/80">
                        {s.label}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="mt-7">
                  <Button to={overview.cta.to} variant="light" size="lg" withArrow className="w-full sm:w-auto">
                    {overview.cta.label}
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
/* Getting started — prerequisites + contact                           */
/* ------------------------------------------------------------------ */
function GettingStarted() {
  const { gettingStarted } = pswProgramPage
  return (
    <section className="bg-bg-mint section-y">
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-12">
          <Reveal variant="left">
            <SectionHeading eyebrow={gettingStarted.heading} title={gettingStarted.prompt} />
            <p className="mt-5 leading-relaxed text-ink-muted text-pretty">
              {gettingStarted.intro}
            </p>
            <ul className="mt-6 space-y-3">
              {gettingStarted.prerequisites.map((p) => (
                <li
                  key={p}
                  className="flex items-start gap-3 rounded-2xl border border-secondary/10 bg-white px-5 py-4 shadow-soft"
                >
                  <FiCheckCircle className="mt-0.5 shrink-0 text-secondary" size={18} />
                  <span className="text-sm font-medium text-ink">{p}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex items-start gap-3 rounded-2xl border border-secondary/15 bg-white px-5 py-4 shadow-soft">
              <FiInfo className="mt-0.5 shrink-0 text-secondary" size={18} />
              <span className="text-sm font-semibold text-ink">
                {gettingStarted.cprNote}
              </span>
            </div>
          </Reveal>

          <Reveal variant="right">
            <ContactHeidi />
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* What the PSW offers                                                  */
/* ------------------------------------------------------------------ */
function Offers() {
  const { offers } = pswProgramPage
  return (
    <section className="bg-bg-white section-y">
      <Container>
        <Reveal variant="up">
          <SectionHeading eyebrow="The Program" title={offers.heading} center />
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {/* PSW description */}
          <Reveal variant="up">
            <div className="card-premium h-full p-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-soft">
                <FiAward size={22} />
              </span>
              <h3 className="mt-5 text-xl font-bold text-ink">The 12-Module Program</h3>
              <p className="mt-3 leading-relaxed text-ink-muted text-pretty">
                {offers.pswBody}
              </p>
            </div>
          </Reveal>

          {/* Internship */}
          <Reveal variant="up" delay={0.05}>
            <div className="relative h-full overflow-hidden rounded-3xl bg-brand-gradient p-8 text-white shadow-elevated">
              <Blob color="white" size={200} className="-right-10 -top-10 opacity-20" />
              <div className="relative">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-primary ring-1 ring-white/20">
                  <FiUsers size={22} />
                </span>
                <h3 className="mt-5 text-xl font-bold text-white">{offers.internship.heading}</h3>
                <p className="mt-3 leading-relaxed text-primary-soft/85 text-pretty">
                  {offers.internship.body}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button to={offers.internship.readMore.to} variant="light" size="sm" withArrow>
                    {offers.internship.readMore.label}
                  </Button>
                  <Button to={offers.internship.contact.to} variant="outlineLight" size="sm">
                    {offers.internship.contact.label}
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Internationals banner */}
        <Reveal variant="up" className="mt-6">
          <div className="flex flex-col items-start gap-4 rounded-3xl border border-secondary/10 bg-bg-mint p-7 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-start gap-3 text-sm leading-relaxed text-ink text-pretty">
              <FiClipboard className="mt-0.5 shrink-0 text-secondary" size={18} />
              {offers.internationals.body}
            </p>
            <Button to={offers.internationals.cta.to} size="sm" withArrow className="shrink-0">
              {offers.internationals.cta.label}
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Course schedule & tuition                                            */
/* ------------------------------------------------------------------ */
function Details() {
  const { details } = pswProgramPage
  return (
    <section className="relative overflow-hidden bg-secondary-deep section-y">
      <div className="absolute inset-0 bg-linegrid opacity-[0.15] mix-blend-overlay" />
      <Blob color="primary" size={320} className="-left-12 top-0 opacity-30" />
      <Container className="relative">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal variant="up">
            <SectionHeadingLight title={details.heading} sub={details.intro} />
          </Reveal>
        </div>

        <div className="mt-10 grid items-center gap-8 lg:grid-cols-2">
          <Reveal variant="left" className="lg:order-2">
            <ContactHeidi variant="dark" />
          </Reveal>
          <Reveal variant="right" delay={0.05} className="lg:order-1">
            <div className="flex items-start gap-3 rounded-3xl border border-white/10 bg-white/5 p-6 text-primary-soft/85 backdrop-blur-sm">
              <FiAlertCircle className="mt-0.5 shrink-0 text-primary" size={20} />
              <p className="text-sm font-medium leading-relaxed text-pretty">
                {details.passLine}
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

function SectionHeadingLight({ title, sub }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <span className="eyebrow justify-center text-primary">
        <span className="h-px w-7 bg-primary/50" />
        Plan Your Enrolment
      </span>
      <h2 className="mt-4 text-h2 font-bold text-white text-balance">{title}</h2>
      {sub && <p className="mt-4 text-lg text-primary-soft/85 text-pretty">{sub}</p>}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Cancellation policy                                                  */
/* ------------------------------------------------------------------ */
function Cancellation() {
  const { cancellation } = pswProgramPage
  return (
    <section className="bg-bg-white section-y">
      <Container>
        <Reveal variant="up">
          <div className="mx-auto flex max-w-4xl items-start gap-4 rounded-3xl border border-secondary/10 bg-bg-mint p-7 shadow-soft">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary text-secondary">
              <FiAlertCircle size={20} />
            </span>
            <div>
              <h3 className="text-lg font-bold text-ink">{cancellation.heading}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted text-pretty">
                {cancellation.body}
              </p>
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
export default function PswProgram() {
  const { hero } = pswProgramPage
  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        lead={hero.lead}
        current="Approved PSW Program"
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-primary-soft backdrop-blur-sm">
            <FiAward size={15} /> 1,800-hour Trade Certificate
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-primary-soft backdrop-blur-sm">
            <FiUsers size={15} /> Apprenticeship & Internship
          </span>
        </div>
      </PageHero>

      <Overview />
      <GettingStarted />
      <Offers />
      <Details />
      <Cancellation />
    </>
  )
}