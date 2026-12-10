import {
  FiHeart,
  FiPhone,
  FiMail,
  FiExternalLink,
  FiAlertCircle,
  FiArrowRight,
  FiShield,
} from 'react-icons/fi'
import { cprFirstAidPage, company } from '../data/content'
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
/* Providers                                                            */
/* ------------------------------------------------------------------ */
function Providers() {
  const { intro, providers } = cprFirstAidPage
  return (
    <section className="bg-bg-white section-y">
      <Container>
        <Reveal variant="up">
          <SectionHeading
            eyebrow="Approved Providers"
            title="Receive your training"
            sub={intro}
            center
          />
        </Reveal>

        <div className="mx-auto mt-12 grid max-w-3xl gap-6 sm:grid-cols-2">
          {providers.map((p, i) => (
            <Reveal variant="up" delay={i * 0.05} key={p.name}>
              <div className="card-premium flex h-full flex-col p-7">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-soft">
                  <FiShield size={26} />
                </span>
                <h3 className="mt-5 text-xl font-bold text-ink">{p.name}</h3>

                <a
                  href={p.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-secondary transition-colors hover:text-secondary-hover"
                >
                  <FiExternalLink size={16} /> {p.website}
                </a>

                <a
                  href={p.phoneHref}
                  className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors hover:text-secondary"
                >
                  <FiPhone size={16} /> {p.phone}
                </a>

                <div className="mt-6 pt-4">
                  <Button href={p.href} size="sm" withArrow className="w-full">
                    Visit website
                  </Button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Further training / contact                                           */
/* ------------------------------------------------------------------ */
function FurtherTraining() {
  const { furtherTraining } = cprFirstAidPage
  return (
    <section className="relative overflow-hidden bg-secondary-deep section-y">
      <div className="absolute inset-0 bg-linegrid opacity-[0.15] mix-blend-overlay" />
      <Blob color="primary" size={320} className="-right-12 top-0 opacity-30" />
      <Container className="relative">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal variant="up">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-primary ring-1 ring-primary/20">
              <FiHeart size={26} />
            </span>
          </Reveal>
          <Reveal variant="up" delay={0.05}>
            <h2 className="mt-6 text-h2 font-bold text-white text-balance">
              Training through Senior Watch
            </h2>
          </Reveal>
          <Reveal variant="up" delay={0.1}>
            <p className="mt-5 text-primary-soft/85 text-pretty">
              {furtherTraining.prompt}{' '}
              <a
                href={company.phoneLocalHref}
                className="font-semibold text-white underline-offset-2 hover:underline"
              >
                {company.phoneLocal}
              </a>
            </p>
          </Reveal>
          <Reveal variant="up" delay={0.15}>
            <p className="mt-3 text-primary-soft/85 text-pretty">{furtherTraining.emailNote}</p>
            <a
              href={company.emailHref}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-base font-semibold text-secondary shadow-soft transition-all hover:shadow-glow"
            >
              <FiMail size={18} /> {company.email}
            </a>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Cancellation policy                                                  */
/* ------------------------------------------------------------------ */
function Cancellation() {
  const { cancellation } = cprFirstAidPage
  return (
    <section className="bg-bg-mint section-y">
      <Container>
        <Reveal variant="up">
          <div className="mx-auto flex max-w-4xl items-start gap-4 rounded-3xl border border-secondary/10 bg-white p-7 shadow-soft">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary text-secondary">
              <FiAlertCircle size={20} />
            </span>
            <div>
              <h3 className="text-lg font-bold text-ink">{cancellation.heading}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted text-pretty">
                {cancellation.body}
              </p>
              <div className="mt-5">
                <Button to="/contact" size="sm" withArrow>
                  Email us
                </Button>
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
export default function CprFirstAid() {
  const { hero } = cprFirstAidPage
  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        lead={hero.lead}
        current="CPR / First Aid Training"
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-primary-soft backdrop-blur-sm">
            <FiShield size={15} /> Required certification
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-primary-soft backdrop-blur-sm">
            <FiHeart size={15} /> Annual renewal
          </span>
        </div>
      </PageHero>

      <Providers />
      <FurtherTraining />
      <Cancellation />
    </>
  )
}