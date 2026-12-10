import {
  FiShield,
  FiArrowRight,
  FiExternalLink,
  FiPhone,
  FiGlobe,
} from 'react-icons/fi'
import { gpsMedicalAlertPage, company } from '../data/content'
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
/* Recommendation                                                       */
/* ------------------------------------------------------------------ */
function Recommendation() {
  const { recommendation } = gpsMedicalAlertPage
  return (
    <section className="bg-bg-white section-y">
      <Container>
        <Reveal variant="up">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-secondary-deep">
              <FiShield size={14} /> {recommendation.badge}
            </span>
            <h2 className="mt-5 text-h2 font-bold gradient-text text-balance">
              {recommendation.name}
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-ink-muted text-pretty">
              {recommendation.intro}
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {recommendation.features.map((f, i) => {
            const Icon = f.icon
            return (
              <Reveal variant="up" delay={i * 0.06} key={f.title}>
                <div className="card-premium group h-full p-8 text-center">
                  <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-brand-gradient text-white shadow-soft transition-transform duration-300 group-hover:-translate-y-1">
                    <Icon size={30} />
                  </span>
                  <h3 className="mt-6 text-lg font-bold text-ink text-balance">{f.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted text-pretty">
                    {f.body}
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
/* Coverage                                                             */
/* ------------------------------------------------------------------ */
function Coverage() {
  const { coverage } = gpsMedicalAlertPage
  return (
    <section className="relative overflow-hidden bg-secondary-deep section-y">
      <div className="absolute inset-0 bg-linegrid opacity-[0.15] mix-blend-overlay" />
      <Blob color="primary" size={340} className="-left-12 top-0 opacity-30" />
      <Blob color="secondary" size={260} className="-right-10 bottom-0 opacity-40" />
      <Container className="relative">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal variant="up">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-primary ring-1 ring-primary/20">
              <FiGlobe size={26} />
            </span>
          </Reveal>
          <Reveal variant="up" delay={0.05}>
            <h2 className="mt-6 text-h2 font-bold text-white text-balance">
              {coverage.heading}
            </h2>
          </Reveal>
          <Reveal variant="up" delay={0.1}>
            <p className="mt-5 leading-relaxed text-primary-soft/85 text-pretty">
              {coverage.body}
            </p>
          </Reveal>
          <Reveal variant="up" delay={0.15}>
            <div className="mx-auto mt-10 grid max-w-2xl grid-cols-3 gap-4">
              {coverage.items.map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-white/10 bg-white/5 p-5 text-center backdrop-blur-sm"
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
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* CTA                                                                 */
/* ------------------------------------------------------------------ */
function Cta() {
  const { cta } = gpsMedicalAlertPage
  return (
    <section className="bg-bg-white section-y">
      <Container>
        <Reveal variant="up">
          <div className="relative overflow-hidden rounded-[2rem] bg-brand-gradient px-8 py-14 text-center shadow-elevated sm:px-12">
            <Blob color="white" size={260} className="-right-10 -top-10 opacity-20" />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-h2 font-bold text-white text-balance">{cta.heading}</h2>
              <p className="mt-4 text-primary-soft/85 text-pretty">{cta.body}</p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <a
                  href={cta.learnMoreHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-base font-semibold text-secondary shadow-soft transition-all hover:shadow-glow"
                >
                  {cta.learnMoreLabel} <FiExternalLink size={16} />
                </a>
                <a
                  href={cta.planHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/40 px-8 py-4 text-base font-semibold text-white transition-colors hover:bg-white hover:text-secondary"
                >
                  {cta.planLabel} <FiArrowRight size={16} />
                </a>
              </div>
              <div className="mt-6 flex items-center justify-center">
                <a
                  href={company.phoneLocalHref}
                  className="inline-flex items-center gap-2 text-sm font-medium text-primary-soft transition-colors hover:text-white"
                >
                  <FiPhone size={15} /> Or call us — {company.phoneLocal}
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
export default function GpsMedicalAlert() {
  const { hero } = gpsMedicalAlertPage
  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        lead={hero.lead}
        current="GPS Medical Alert"
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-primary-soft backdrop-blur-sm">
            <FiGlobe size={15} /> Canada & USA
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-primary-soft backdrop-blur-sm">
            <FiShield size={15} /> 24/7 monitoring
          </span>
        </div>
      </PageHero>

      <Recommendation />
      <Coverage />
      <Cta />
    </>
  )
}