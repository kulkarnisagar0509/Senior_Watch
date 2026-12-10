import {
  FiHeart,
  FiUsers,
  FiShield,
  FiCheckCircle,
  FiBookOpen,
  FiClock,
  FiMail,
  FiBriefcase,
  FiAward,
  FiRefreshCw,
  FiActivity,
  FiAlertCircle,
  FiArrowRight,
} from 'react-icons/fi'
import { careersPage, company } from '../data/content'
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
/* Intro — overview + requirements                                      */
/* ------------------------------------------------------------------ */
function Intro() {
  const { intro } = careersPage
  return (
    <section className="bg-bg-white section-y">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal variant="left">
            <SectionHeading eyebrow="A Career With Purpose" title="A rewarding path, fully supported" />
            <p className="mt-6 text-lg leading-relaxed text-ink-muted text-pretty">
              {intro.body}
            </p>
            <p className="mt-5 leading-relaxed text-ink-muted text-pretty">
              {intro.partTime}
            </p>
            <div className="mt-6 rounded-2xl border border-secondary/10 bg-bg-mint p-5">
              <p className="flex items-start gap-3 text-sm leading-relaxed text-ink text-pretty">
                <FiBookOpen className="mt-0.5 shrink-0 text-secondary" size={18} />
                {intro.intern}
              </p>
            </div>
          </Reveal>

          <Reveal variant="right">
            <div className="relative rounded-3xl border border-secondary/10 bg-bg-mint p-8 shadow-soft">
              <div className="absolute -right-4 -top-4 hidden h-20 w-20 rounded-2xl bg-primary-gradient sm:block" />
              <div className="relative">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-soft">
                  <FiBriefcase size={22} />
                </span>
                <h3 className="mt-5 text-h3 font-bold text-ink">
                  {intro.fullTime.heading}
                </h3>
                <p className="mt-3 leading-relaxed text-ink-muted text-pretty">
                  {intro.fullTime.body}
                </p>
                <ul className="mt-5 space-y-3">
                  {intro.fullTime.requirements.map((r) => (
                    <li key={r} className="flex items-start gap-3">
                      <FiCheckCircle className="mt-0.5 shrink-0 text-secondary" size={20} />
                      <span className="font-medium text-ink">{r}</span>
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
/* We offer you                                                         */
/* ------------------------------------------------------------------ */
const OFFER_ICONS = [FiUsers, FiBookOpen, FiShield, FiAward]

function Offer() {
  const { offer } = careersPage
  return (
    <section className="bg-bg-mint section-y">
      <Container>
        <Reveal variant="up">
          <SectionHeading eyebrow="What We Offer" title={offer.heading} center />
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {offer.items.map((item, i) => {
            const Icon = OFFER_ICONS[i] || FiHeart
            return (
              <Reveal variant="up" key={item.title}>
                <div className="card-premium group h-full p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-secondary transition-colors duration-300 group-hover:bg-brand-gradient group-hover:text-white">
                    <Icon size={22} />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-ink">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted text-pretty">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </div>

        <Reveal variant="up" className="mt-8">
          <div className="flex items-start gap-3 rounded-2xl border border-secondary/15 bg-white px-6 py-5 shadow-soft">
            <FiAlertCircle className="mt-0.5 shrink-0 text-secondary" size={20} />
            <p className="text-sm leading-relaxed text-ink text-pretty">
              {offer.conditional}
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Caring for our Employees — staff protection policies                 */
/* ------------------------------------------------------------------ */
function CaringForEmployees() {
  const { caringForEmployees } = careersPage
  return (
    <section className="relative overflow-hidden bg-secondary-deep section-y">
      <div className="absolute inset-0 bg-linegrid opacity-[0.15] mix-blend-overlay" />
      <Blob color="primary" size={340} className="-left-12 top-0 opacity-30" />
      <Container className="relative">
        <Reveal variant="up">
          <div className="mx-auto max-w-3xl text-center">
            <span className="eyebrow text-primary">
              <span className="h-px w-7 bg-primary/50" />
              Staff Well-being
            </span>
            <h2 className="mt-4 text-h2 font-bold text-white text-balance">
              {caringForEmployees.heading}
            </h2>
            <p className="mt-4 text-2xl font-heading font-medium italic text-primary text-balance">
              {caringForEmployees.tagline}
            </p>
            <p className="mt-5 leading-relaxed text-primary-soft/85 text-pretty">
              {caringForEmployees.intro}
            </p>
          </div>
        </Reveal>

        <Reveal variant="up" delay={0.05}>
          <p className="mx-auto mt-8 max-w-2xl text-center text-sm font-semibold uppercase tracking-[0.14em] text-primary-soft/70">
            {caringForEmployees.policiesNote}
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {caringForEmployees.policies.map((p, i) => {
            const icons = [FiAlertCircle, FiActivity, FiShield, FiRefreshCw]
            const Icon = icons[i] || FiShield
            return (
              <Reveal variant="up" delay={i * 0.05} key={p.title}>
                <div className="h-full rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-primary ring-1 ring-primary/20">
                    <Icon size={20} />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-white">{p.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-primary-soft/80 text-pretty">
                    {p.body}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </div>

        <Reveal variant="up" className="mt-10">
          <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 rounded-3xl border border-primary/20 bg-white/5 p-7 text-center sm:flex-row sm:justify-between sm:text-left">
            <p className="flex items-start gap-3 text-sm leading-relaxed text-primary-soft/85 text-pretty">
              <FiCheckCircle className="mt-0.5 shrink-0 text-primary" size={18} />
              {caringForEmployees.closing}
            </p>
            <Button to={caringForEmployees.cta.to} variant="light" size="sm" withArrow className="shrink-0">
              {caringForEmployees.cta.label}
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Benefits                                                             */
/* ------------------------------------------------------------------ */
function Benefits() {
  const { benefits } = careersPage
  return (
    <section className="bg-bg-white section-y">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal variant="left">
            <SectionHeading eyebrow="Why Join Us" title={benefits.heading} />
            <ul className="mt-7 space-y-3">
              {benefits.items.map((b) => (
                <li
                  key={b}
                  className="flex items-start gap-3 rounded-2xl border border-secondary/10 bg-bg-mint px-5 py-4 shadow-soft"
                >
                  <FiCheckCircle className="mt-0.5 shrink-0 text-secondary" size={18} />
                  <span className="text-sm font-medium leading-relaxed text-ink text-pretty">
                    {b}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal variant="right">
            <div className="relative h-full overflow-hidden rounded-3xl bg-brand-gradient p-8 text-white shadow-elevated">
              <Blob color="white" size={220} className="-right-10 -top-10 opacity-20" />
              <div className="relative">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-primary ring-1 ring-white/20">
                  <FiHeart size={22} />
                </span>
                <h3 className="mt-5 text-xl font-bold text-white">A family that cares</h3>
                <p className="mt-3 leading-relaxed text-primary-soft/85 text-pretty">
                  {benefits.note}
                </p>
                <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-primary">
                  <FiClock size={16} /> Weekends welcome · PSW & interns encouraged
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
/* Connect CTA                                                         */
/* ------------------------------------------------------------------ */
function ConnectCTA() {
  const { connect } = careersPage
  return (
    <section className="bg-bg-mint section-y">
      <Container>
        <Reveal variant="up">
          <div className="relative overflow-hidden rounded-[2rem] bg-brand-gradient px-8 py-14 text-center shadow-elevated sm:px-12">
            <Blob color="white" size={260} className="-right-10 -top-10 opacity-20" />
            <div className="relative mx-auto max-w-2xl">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-primary ring-1 ring-primary/20">
                <FiMail size={26} />
              </span>
              <h2 className="mt-6 text-h2 font-bold text-white text-balance">
                {connect.heading}
              </h2>
              <p className="mt-4 text-primary-soft/85 text-pretty">{connect.body}</p>
              <p className="mt-5 text-sm text-primary-soft/75 text-pretty">
                {connect.instructions}
              </p>
              <a
                href={`mailto:${connect.email}`}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-base font-semibold text-secondary shadow-soft transition-all hover:shadow-glow"
              >
                <FiMail size={18} /> {connect.email}
              </a>
              <div className="mt-8">
                <Button to="/careers/job-openings" variant="light" size="lg" withArrow>
                  View Job Postings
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
export default function Careers() {
  const { hero } = careersPage
  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        lead={hero.lead}
        current="Careers"
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-primary-soft backdrop-blur-sm">
            <FiBriefcase size={15} /> Full-time & part-time
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-primary-soft backdrop-blur-sm">
            <FiBookOpen size={15} /> Care-Ed training available
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-primary-soft backdrop-blur-sm">
            <FiUsers size={15} /> Join a care team
          </span>
        </div>
      </PageHero>

      <Intro />
      <Offer />
      <CaringForEmployees />
      <Benefits />
      <ConnectCTA />
    </>
  )
}