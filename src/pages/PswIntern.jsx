import {
  FiBookOpen,
  FiAward,
  FiCheckCircle,
  FiPhone,
  FiMail,
  FiUsers,
  FiBriefcase,
  FiArrowRight,
  FiClipboard,
} from 'react-icons/fi'
import { pswInternPage, company } from '../data/content'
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
  const { intro } = pswInternPage
  return (
    <section className="bg-bg-white section-y">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal variant="left">
            <SectionHeading eyebrow="The Internship Program" title="An employment offer to qualified students" />
            <div className="mt-6 space-y-4">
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
                  <FiBriefcase size={26} />
                </span>
                <h3 className="mt-5 text-2xl font-bold text-white text-balance">
                  Program highlights
                </h3>
                <ul className="mt-5 space-y-3">
                  {intro.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-3">
                      <FiCheckCircle className="mt-0.5 shrink-0 text-primary" size={18} />
                      <span className="text-sm leading-relaxed text-primary-soft/90 text-pretty">
                        {h}
                      </span>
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
/* Modules                                                              */
/* ------------------------------------------------------------------ */
function Modules() {
  const { modules } = pswInternPage
  return (
    <section className="bg-bg-mint section-y">
      <Container>
        <Reveal variant="up">
          <SectionHeading
            eyebrow="Curriculum"
            title={modules.heading}
            sub={modules.subheading}
            center
          />
        </Reveal>

        <ul className="mx-auto mt-12 grid max-w-4xl gap-3 sm:grid-cols-2">
          {modules.items.map((m, i) => (
            <Reveal variant="up" delay={(i % 2) * 0.05} as="li" key={m}>
              <div className="card-premium flex h-full items-center gap-4 p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-gradient font-heading text-sm font-bold text-white shadow-soft">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="text-sm font-bold leading-snug text-ink text-pretty">
                  {m}
                </span>
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Register / contact Heidi                                            */
/* ------------------------------------------------------------------ */
function Register() {
  const { register } = pswInternPage
  return (
    <section className="relative overflow-hidden bg-secondary-deep section-y">
      <div className="absolute inset-0 bg-linegrid opacity-[0.15] mix-blend-overlay" />
      <Blob color="primary" size={320} className="-right-12 top-0 opacity-30" />
      <Container className="relative">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal variant="up">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-primary ring-1 ring-primary/20">
              <FiMail size={26} />
            </span>
          </Reveal>
          <Reveal variant="up" delay={0.05}>
            <h2 className="mt-6 text-h2 font-bold text-white text-balance">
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
          <Reveal variant="up" delay={0.2}>
            <div className="mt-8">
              <Button to="/contact" variant="light" size="lg" withArrow>
                Contact us
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Page                                                                 */
/* ------------------------------------------------------------------ */
export default function PswIntern() {
  const { hero } = pswInternPage
  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        lead={hero.lead}
        current="PSW Intern Program"
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary-gradient px-4 py-2 text-sm font-bold text-secondary-deep">
            <FiAward size={15} /> {hero.tagline}
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-primary-soft backdrop-blur-sm">
            <FiBookOpen size={15} /> 11 modules
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-primary-soft backdrop-blur-sm">
            <FiUsers size={15} /> Paid employment
          </span>
        </div>
      </PageHero>

      <Intro />
      <Modules />
      <Register />
    </>
  )
}