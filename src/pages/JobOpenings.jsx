import {
  FiBriefcase,
  FiMapPin,
  FiMail,
  FiArrowRight,
  FiExternalLink,
  FiBookOpen,
  FiCheckCircle,
  FiSearch,
  FiLink,
} from 'react-icons/fi'
import { jobOpeningsPage } from '../data/content'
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
/* Job postings list                                                    */
/* ------------------------------------------------------------------ */
function Postings() {
  const { postings, jobBankLabel, jobBankHref, applyInstructions, email } = jobOpeningsPage
  return (
    <section className="bg-bg-white section-y">
      <Container>
        <Reveal variant="up">
          <SectionHeading
            eyebrow="Open Positions"
            title="Current Job Postings"
            sub="Here are the jobs presently available at Senior Watch Home Care. Apply by e-mail with your résumé and cover letter."
            center
          />
        </Reveal>

        <div className="mx-auto mt-12 max-w-3xl space-y-4">
          {postings.map((p, i) => (
            <Reveal variant="up" delay={i * 0.05} key={p.title}>
              <div className="card-premium group flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-secondary transition-colors duration-300 group-hover:bg-brand-gradient group-hover:text-white">
                    <FiBriefcase size={22} />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-ink">{p.title}</h3>
                    <p className="mt-0.5 flex items-center gap-1.5 text-sm text-ink-muted">
                      <FiMapPin size={14} /> {p.location}
                    </p>
                  </div>
                </div>
                <a
                  href={`mailto:${email}?subject=Application: ${encodeURIComponent(p.title)}`}
                  className="inline-flex shrink-0 items-center gap-2 rounded-full bg-brand-gradient px-5 py-2.5 text-sm font-semibold text-white shadow-soft transition-all hover:shadow-glow"
                >
                  Apply <FiArrowRight size={15} />
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Job Bank + apply instructions */}
        <Reveal variant="up" className="mx-auto mt-10 max-w-3xl">
          <div className="grid gap-5 sm:grid-cols-2">
            <a
              href={jobBankHref}
              target="_blank"
              rel="noreferrer"
              className="card-premium flex items-center gap-4 p-6"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-bg-mint text-secondary">
                <FiSearch size={20} />
              </span>
              <div>
                <p className="text-sm font-bold text-ink">{jobBankLabel}</p>
                <p className="mt-0.5 flex items-center gap-1 text-xs text-secondary">
                  New Brunswick Job Bank <FiExternalLink size={12} />
                </p>
              </div>
            </a>

            <div className="rounded-3xl border border-secondary/10 bg-bg-mint p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-soft">
                <FiMail size={20} />
              </span>
              <p className="mt-4 text-sm leading-relaxed text-ink-muted text-pretty">
                {applyInstructions}
              </p>
              <a
                href={`mailto:${email}`}
                className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-secondary transition-colors hover:text-secondary-hover"
              >
                <FiMail size={15} /> {email}
              </a>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Need training?                                                       */
/* ------------------------------------------------------------------ */
function NeedTraining() {
  const { training } = jobOpeningsPage
  return (
    <section className="relative overflow-hidden bg-secondary-deep section-y">
      <div className="absolute inset-0 bg-linegrid opacity-[0.15] mix-blend-overlay" />
      <Blob color="primary" size={320} className="-right-12 top-0 opacity-30" />
      <Container className="relative">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal variant="up">
            <span className="eyebrow text-primary">
              <span className="h-px w-7 bg-primary/50" />
              {training.eyebrow}
            </span>
          </Reveal>
          <Reveal variant="up" delay={0.05}>
            <h2 className="mt-4 text-h2 font-bold text-white text-balance">
              {training.heading}
            </h2>
          </Reveal>
          <Reveal variant="up" delay={0.1}>
            <p className="mt-5 leading-relaxed text-primary-soft/85 text-pretty">
              {training.body}
            </p>
          </Reveal>
          <Reveal variant="up" delay={0.15}>
            <p className="mt-6 text-lg font-heading font-medium italic text-primary text-balance">
              {training.prompt}
            </p>
          </Reveal>
          <Reveal variant="up" delay={0.2}>
            <div className="mt-8">
              <Button to={training.cta.to} variant="light" size="lg" withArrow>
                {training.cta.label}
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Helpful links                                                        */
/* ------------------------------------------------------------------ */
function HelpfulLinks() {
  const { helpfulLinks } = jobOpeningsPage
  return (
    <section className="bg-bg-white section-y">
      <Container>
        <Reveal variant="up">
          <SectionHeading
            eyebrow="Resources"
            title={helpfulLinks.heading}
            sub="Useful organizations and references for caregivers and health-care professionals."
            center
          />
        </Reveal>

        <ul className="mx-auto mt-12 grid max-w-4xl gap-3 sm:grid-cols-2">
          {helpfulLinks.items.map((l, i) => (
            <Reveal variant="up" delay={i * 0.04} key={l.label} as="li">
              <a
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className="card-premium flex h-full items-start gap-4 p-5"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-secondary">
                  <FiLink size={18} />
                </span>
                <div>
                  <p className="flex items-center gap-1.5 text-sm font-bold text-ink">
                    {l.label}
                    <FiExternalLink className="text-ink-soft" size={12} />
                  </p>
                  {l.note && (
                    <p className="mt-1 text-xs leading-relaxed text-ink-muted text-pretty">
                      {l.note}
                    </p>
                  )}
                </div>
              </a>
            </Reveal>
          ))}
        </ul>

        <Reveal variant="up" className="mx-auto mt-10 max-w-3xl">
          <div className="flex items-start gap-3 rounded-2xl border border-secondary/10 bg-bg-mint px-6 py-5">
            <FiCheckCircle className="mt-0.5 shrink-0 text-secondary" size={20} />
            <p className="text-sm leading-relaxed text-ink-muted text-pretty">
              Looking to grow your skills? Visit our learning center, Care-Ed, for the
              Personal Support Worker Program and “Earn and Learn” internship.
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
export default function JobOpenings() {
  const { hero } = jobOpeningsPage
  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        lead={hero.lead}
        current="Job Openings"
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-primary-soft backdrop-blur-sm">
            <FiBriefcase size={15} /> {jobOpeningsPage.postings.length} open roles
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-primary-soft backdrop-blur-sm">
            <FiMapPin size={15} /> Greater Saint John
          </span>
        </div>
      </PageHero>

      <Postings />
      <NeedTraining />
      <HelpfulLinks />
    </>
  )
}