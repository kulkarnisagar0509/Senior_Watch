import {
  FiShield,
  FiCheckCircle,
  FiAward,
  FiHeart,
  FiBookOpen,
  FiMail,
  FiGift,
  FiPhone,
} from 'react-icons/fi'
import { aboutPage, company } from '../data/content'
import PageHero from '../components/ui/PageHero'
import Container from '../components/ui/Container'
import Reveal from '../components/ui/Reveal'
import Button from '../components/ui/Button'
import Blob from '../components/ui/Blob'

/* ------------------------------------------------------------------ */
/* Shared helpers                                                      */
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
/* Mission                                                             */
/* ------------------------------------------------------------------ */
function Mission() {
  return (
    <section className="relative overflow-hidden bg-bg-cream section-y">
      <Blob color="primary" size={300} className="left-1/2 top-0 -translate-x-1/2 opacity-30" />
      <Container className="relative">
        <Reveal variant="up" className="mx-auto max-w-3xl text-center">
          <span className="font-heading text-7xl leading-none text-secondary/20" aria-hidden>
            &ldquo;
          </span>
          <blockquote className="-mt-8">
            <p className="font-heading text-h3 font-medium italic leading-snug text-secondary-deep text-balance">
              {aboutPage.mission.quote}
            </p>
            <footer className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-secondary">
              Our Mission
            </footer>
          </blockquote>
        </Reveal>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Dedication + caregiver training                                     */
/* ------------------------------------------------------------------ */
function Dedication() {
  const { dedication } = aboutPage
  return (
    <section className="bg-bg-white section-y">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal variant="left">
            <SectionHeading eyebrow="Our Focus" title={dedication.heading} />
            <p className="mt-6 text-lg leading-relaxed text-ink-muted text-pretty">
              {dedication.body}
            </p>
          </Reveal>

          <Reveal variant="right">
            <div className="relative rounded-3xl border border-secondary/10 bg-bg-mint p-8 shadow-soft">
              <div className="absolute -right-4 -top-4 hidden h-20 w-20 rounded-2xl bg-primary-gradient sm:block" />
              <div className="relative">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-soft">
                  <FiShield size={22} />
                </span>
                <h3 className="mt-5 text-h3 font-bold text-ink">Caregiver Training Requirements</h3>
                <ul className="mt-5 space-y-3">
                  {dedication.training.map((t) => (
                    <li key={t} className="flex items-center gap-3">
                      <FiCheckCircle className="shrink-0 text-secondary" size={20} />
                      <span className="font-medium text-ink">{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Why Senior Watch? (differentiators)                                 */
/* ------------------------------------------------------------------ */
function Differentiators() {
  const { differentiators } = aboutPage
  return (
    <section className="bg-bg-mint section-y">
      <Container>
        <Reveal variant="up">
          <SectionHeading
            eyebrow="What Sets Us Apart"
            title={differentiators.heading}
            sub={differentiators.subheading}
            center
          />
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {differentiators.items.map((item) => {
            const Icon = item.icon
            return (
              <Reveal variant="up" key={item.title}>
                <div className="card-premium group h-full p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-secondary transition-colors duration-300 group-hover:bg-brand-gradient group-hover:text-white">
                    <Icon size={22} />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-ink">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">{item.body}</p>
                </div>
              </Reveal>
            )
          })}

          {/* CTA tile to balance the grid (7 items + 1 = 8) */}
          <Reveal variant="up">
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-brand-gradient p-7 text-white shadow-elevated">
              <div>
                <h3 className="text-lg font-bold text-white">Have a question about our care?</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-primary-soft/85">
                  Talk to our care team — we’re available 24/7 across Atlantic Canada.
                </p>
              </div>
              <Button to="/contact" variant="light" size="sm" withArrow className="mt-6">
                Contact Us
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Our History (timeline)                                              */
/* ------------------------------------------------------------------ */
function History() {
  const { history } = aboutPage
  return (
    <section className="bg-bg-white section-y">
      <Container>
        <Reveal variant="up">
          <SectionHeading eyebrow="Our Story" title={history.heading} center />
        </Reveal>

        <div className="mx-auto mt-14 max-w-3xl">
          <ol className="relative ml-3 border-l-2 border-primary">
            {history.timeline.map((t) => (
              <Reveal as="li" variant="up" key={t.year} className="relative mb-10 pl-8 last:mb-0">
                <span className="absolute -left-[11px] top-1 flex h-5 w-5 items-center justify-center rounded-full bg-brand-gradient ring-4 ring-white" />
                <span className="font-heading text-sm font-bold uppercase tracking-wider text-secondary">
                  {t.year}
                </span>
                <p className="mt-2 leading-relaxed text-ink-muted text-pretty">{t.body}</p>
              </Reveal>
            ))}
          </ol>

          <Reveal variant="up" className="mt-10 rounded-3xl border border-secondary/10 bg-bg-mint p-7">
            <p className="leading-relaxed text-ink-muted text-pretty">{history.closing}</p>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Executive Profile                                                   */
/* ------------------------------------------------------------------ */
function Executives() {
  const { executives } = aboutPage
  return (
    <section className="bg-bg-cream section-y">
      <Container>
        <Reveal variant="up">
          <SectionHeading eyebrow="Leadership" title={executives.heading} center />
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {executives.people.map((p) => (
            <Reveal variant="up" key={p.name}>
              <article
                className={`relative h-full rounded-3xl border border-secondary/10 bg-white p-8 shadow-card ${
                  p.inMemory ? 'ring-1 ring-primary/50' : ''
                }`}
              >
                {p.inMemory && (
                  <span className="absolute right-6 top-6 rounded-full bg-primary/60 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-secondary-deep">
                    In memory
                  </span>
                )}
                <div className="flex items-center gap-4">
                  <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-brand-gradient font-heading text-xl font-bold text-white shadow-soft">
                    {p.initials}
                  </span>
                  <div>
                    <h3 className="text-xl font-bold text-ink">{p.name}</h3>
                    {p.years && <p className="text-sm text-ink-soft">{p.years}</p>}
                    <p className="mt-0.5 text-sm font-semibold text-secondary">{p.title}</p>
                  </div>
                </div>

                {p.subtitle && (
                  <p className="mt-4 text-xs font-medium uppercase tracking-wider text-ink-soft">
                    {p.subtitle}
                  </p>
                )}

                <div className="mt-4 space-y-3">
                  {p.bio.map((para, i) => (
                    <p key={i} className="text-sm leading-relaxed text-ink-muted text-pretty">
                      {para}
                    </p>
                  ))}
                </div>

                {p.email && (
                  <a
                    href={`mailto:${p.email}`}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-secondary transition-colors hover:text-secondary-hover"
                  >
                    <FiMail size={16} /> {p.email}
                  </a>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Awards                                                              */
/* ------------------------------------------------------------------ */
function Awards() {
  const { awards } = aboutPage
  return (
    <section className="bg-bg-mint section-y">
      <Container>
        <Reveal variant="up">
          <SectionHeading eyebrow="Recognition" title={awards.heading} center />
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          <Reveal variant="up" className="lg:col-span-1">
            <div className="relative h-full overflow-hidden rounded-3xl bg-brand-gradient p-8 text-white shadow-elevated">
              <FiAward className="opacity-25" size={64} />
              <p className="mt-4 text-sm font-semibold uppercase tracking-wider text-primary-soft">
                Featured · {awards.featured.year}
              </p>
              <h3 className="mt-2 text-2xl font-bold text-white">{awards.featured.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-primary-soft/85">
                {awards.featured.note}
              </p>
            </div>
          </Reveal>

          <Reveal variant="up" className="lg:col-span-2">
            <ul className="grid h-full gap-3 sm:grid-cols-2">
              {awards.items.map((a) => (
                <li
                  key={a}
                  className="flex items-start gap-3 rounded-2xl border border-secondary/10 bg-white px-5 py-4 shadow-soft transition-colors hover:border-secondary/20"
                >
                  <FiAward className="mt-0.5 shrink-0 text-secondary" size={20} />
                  <span className="text-sm font-medium leading-snug text-ink">{a}</span>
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
/* In the Community                                                    */
/* ------------------------------------------------------------------ */
function Community() {
  const { community } = aboutPage
  return (
    <section className="bg-bg-white section-y">
      <Container>
        <Reveal variant="up">
          <SectionHeading eyebrow="Giving Back" title={community.heading} sub={community.intro} center />
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <Reveal variant="up">
            <div className="h-full rounded-3xl border border-secondary/10 bg-bg-mint p-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-soft">
                <FiHeart size={22} />
              </span>
              <h3 className="mt-5 text-xl font-bold text-ink">{community.freeFootCare.title}</h3>
              <p className="mt-3 leading-relaxed text-ink-muted text-pretty">
                {community.freeFootCare.body}
              </p>
            </div>
          </Reveal>

          <Reveal variant="up">
            <div className="h-full rounded-3xl border border-secondary/10 bg-bg-mint p-8">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-soft">
                <FiBookOpen size={22} />
              </span>
              <h3 className="mt-5 text-xl font-bold text-ink">{community.sessions.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {community.sessions.items.map((s) => (
                  <li
                    key={s}
                    className="rounded-full border border-secondary/15 bg-white px-4 py-2 text-sm font-medium text-ink"
                  >
                    {s}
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
/* Educational Endowment Fund                                          */
/* ------------------------------------------------------------------ */
function Endowment() {
  const { endowment } = aboutPage
  return (
    <section className="relative overflow-hidden bg-secondary-deep section-y">
      <div className="absolute inset-0 bg-linegrid opacity-[0.15] mix-blend-overlay" />
      <Blob color="primary" size={320} className="-left-10 top-0 opacity-30" />
      <Container className="relative">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal variant="up">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-primary ring-1 ring-primary/20">
              <FiGift size={26} />
            </span>
          </Reveal>
          <Reveal variant="up" delay={0.05}>
            <h2 className="mt-6 text-h2 font-bold text-white text-balance">{endowment.heading}</h2>
          </Reveal>
          <div className="mt-6 space-y-4">
            {endowment.body.map((p, i) => (
              <Reveal variant="up" delay={0.1 + i * 0.05} key={i}>
                <p className="leading-relaxed text-primary-soft/85 text-pretty">{p}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Standards & Memberships                                             */
/* ------------------------------------------------------------------ */
function StandardsMemberships() {
  const { standards, memberships } = aboutPage
  return (
    <section className="bg-bg-mint section-y">
      <Container>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
          <Reveal variant="left">
            <span className="eyebrow">
              <span className="h-px w-7 bg-secondary/40" />
              Accreditation
            </span>
            <h2 className="mt-4 text-h3 font-bold text-ink">{standards.heading}</h2>
            <p className="mt-4 leading-relaxed text-ink-muted text-pretty">{standards.intro}</p>

            <div className="mt-6 space-y-4">
              <div className="rounded-2xl border border-secondary/10 bg-white p-5 shadow-soft">
                <p className="text-xs font-semibold uppercase tracking-wider text-secondary">Training</p>
                <p className="mt-1.5 flex items-start gap-2 text-sm font-medium text-ink">
                  <FiCheckCircle className="mt-0.5 shrink-0 text-secondary" size={18} />
                  {standards.training}
                </p>
              </div>
              <div className="rounded-2xl border border-secondary/10 bg-white p-5 shadow-soft">
                <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
                  {standards.serviceLabel}
                </p>
                <ul className="mt-2 space-y-2">
                  {standards.services.map((s) => (
                    <li key={s} className="flex items-start gap-2 text-sm text-ink">
                      <FiCheckCircle className="mt-0.5 shrink-0 text-secondary" size={16} />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal variant="right">
            <span className="eyebrow">
              <span className="h-px w-7 bg-secondary/40" />
              Affiliations
            </span>
            <h2 className="mt-4 text-h3 font-bold text-ink">{memberships.heading}</h2>
            <p className="mt-4 leading-relaxed text-ink-muted text-pretty">{memberships.intro}</p>

            <ul className="mt-6 space-y-3">
              {memberships.items.map((m) => (
                <li
                  key={m}
                  className="flex items-start gap-3 rounded-2xl border border-secondary/10 bg-white px-5 py-3.5 shadow-soft"
                >
                  <FiCheckCircle className="mt-0.5 shrink-0 text-secondary" size={18} />
                  <span className="text-sm font-medium text-ink">{m}</span>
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
/* Closing CTA                                                         */
/* ------------------------------------------------------------------ */
function ClosingCTA() {
  return (
    <section className="bg-bg-white section-y">
      <Container>
        <Reveal variant="up">
          <div className="relative overflow-hidden rounded-[2rem] bg-brand-gradient px-8 py-14 text-center shadow-elevated sm:px-12">
            <Blob color="white" size={260} className="-right-10 -top-10 opacity-20" />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-h2 font-bold text-white text-balance">
                Ready to experience compassionate senior care?
              </h2>
              <p className="mt-4 text-primary-soft/85">
                Speak with our care team to find the right support for your family — available 24/7
                across Atlantic Canada.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Button to="/contact" variant="light" size="lg" withArrow>
                  Contact Us
                </Button>
                <a
                  href={company.phoneLocalHref}
                  className="inline-flex items-center gap-2 rounded-full border border-white/40 px-8 py-4 text-base font-semibold text-white transition-colors hover:bg-white hover:text-secondary"
                >
                  <FiPhone size={18} /> {company.phoneLocal}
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
/* Page                                                                */
/* ------------------------------------------------------------------ */
export default function About() {
  const { hero } = aboutPage
  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        lead={hero.lead}
        current="About"
      >
        <div className="mt-10 flex flex-wrap gap-3">
          {hero.credentials.map((c) => (
            <span
              key={c.label}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-primary-soft backdrop-blur-sm"
            >
              <span className="font-heading font-bold text-white">{c.value}</span>
              <span className="text-primary-soft/70">{c.label}</span>
            </span>
          ))}
        </div>
      </PageHero>

      <Mission />
      <Dedication />
      <Differentiators />
      <History />
      <Executives />
      <Awards />
      <Community />
      <Endowment />
      <StandardsMemberships />
      <ClosingCTA />
    </>
  )
}