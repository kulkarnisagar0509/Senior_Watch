import {
  FiBookOpen,
  FiMail,
  FiLink,
  FiExternalLink,
  FiArrowRight,
  FiCalendar,
  FiHeart,
  FiAward,
  FiChevronRight,
} from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { resourcePage } from '../data/content'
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
/* Intro — blog banner                                                  */
/* ------------------------------------------------------------------ */
function Intro() {
  const { hero, blogCta } = resourcePage
  return (
    <section className="bg-bg-white section-y">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal variant="left">
            <SectionHeading eyebrow="Read & Learn" title={hero.title} />
            <p className="mt-6 leading-relaxed text-ink-muted text-pretty">{hero.lead}</p>
            <div className="mt-7">
              <Button href={blogCta.href} size="lg" withArrow>
                <FiBookOpen size={18} /> {blogCta.label}
              </Button>
            </div>
          </Reveal>

          <Reveal variant="right">
            <div className="relative overflow-hidden rounded-3xl bg-brand-gradient p-9 text-white shadow-elevated">
              <Blob color="white" size={220} className="-right-10 -top-10 opacity-20" />
              <div className="relative">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-primary ring-1 ring-white/20">
                  <FiMail size={26} />
                </span>
                <h3 className="mt-5 text-2xl font-bold text-white text-balance">
                  Aging is a family affair
                </h3>
                <p className="mt-3 leading-relaxed text-primary-soft/85 text-pretty">
                  We help you reach for the right comfort level in caring for your family
                  member — with guiding principles you can rely on.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* About Sharon O'Brien                                                 */
/* ------------------------------------------------------------------ */
function AboutSharon() {
  const { sharon } = resourcePage
  return (
    <section className="bg-bg-mint section-y">
      <Container>
        <Reveal variant="up">
          <SectionHeading
            eyebrow={sharon.eyebrow}
            title="About Sharon O’Brien"
            center
          />
        </Reveal>

        <Reveal variant="up" delay={0.05}>
          <article className="mx-auto mt-12 max-w-4xl rounded-3xl border border-secondary/10 bg-white p-8 shadow-card sm:p-10">
            <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
              <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-brand-gradient font-heading text-2xl font-bold text-white shadow-soft">
                {sharon.initials}
              </span>
              <div>
                <h3 className="text-2xl font-bold text-ink">{sharon.name}</h3>
                <p className="text-sm text-ink-soft">{sharon.years}</p>
                <p className="mt-0.5 text-sm font-semibold text-secondary">{sharon.title}</p>
              </div>
            </div>

            <p className="mt-6 font-heading text-lg font-medium italic leading-snug text-secondary-deep text-balance">
              {sharon.tagline}
            </p>

            <div className="mt-5 space-y-4">
              {sharon.paragraphs.map((p, i) => (
                <p key={i} className="leading-relaxed text-ink-muted text-pretty">
                  {p}
                </p>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-secondary/15 bg-bg-mint px-4 py-2 text-sm font-medium text-secondary">
                <FiAward size={15} /> 500+ published articles
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-secondary/15 bg-bg-mint px-4 py-2 text-sm font-medium text-secondary">
                <FiHeart size={15} /> 30+ years of training leadership
              </span>
            </div>
          </article>
        </Reveal>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Email archive                                                        */
/* ------------------------------------------------------------------ */
function Archive() {
  const { archive } = resourcePage
  return (
    <section className="bg-bg-white section-y">
      <Container>
        <Reveal variant="up">
          <SectionHeading
            eyebrow="From the Newsletter"
            title={archive.heading}
            sub={archive.subheading}
            center
          />
        </Reveal>

        <ul className="mx-auto mt-12 max-w-3xl divide-y divide-secondary/10 overflow-hidden rounded-3xl border border-secondary/10 bg-white shadow-card">
          {archive.items.map((item, i) => (
            <Reveal variant="up" delay={i * 0.04} as="li" key={item.title}>
              <a
                href="#"
                className="group flex items-center gap-4 px-6 py-5 transition-colors hover:bg-bg-mint"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary text-secondary transition-colors duration-300 group-hover:bg-brand-gradient group-hover:text-white">
                  <FiCalendar size={20} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
                    {item.date}
                  </p>
                  <p className="mt-0.5 truncate text-base font-bold text-ink">
                    {item.title}
                  </p>
                </div>
                <FiChevronRight
                  className="shrink-0 text-ink-soft transition-all duration-300 group-hover:translate-x-1 group-hover:text-secondary"
                  size={20}
                />
              </a>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Links                                                                */
/* ------------------------------------------------------------------ */
function Links() {
  const { links } = resourcePage
  return (
    <section className="bg-bg-mint section-y">
      <Container>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
          <Reveal variant="left">
            <SectionHeading eyebrow="Trusted Resources" title={links.heading} sub={links.subheading} />
            <ul className="mt-7 space-y-3">
              {links.items.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className="card-premium group flex items-center gap-4 p-5"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary text-secondary transition-colors duration-300 group-hover:bg-brand-gradient group-hover:text-white">
                      <FiLink size={20} />
                    </span>
                    <span className="flex-1 text-sm font-bold text-ink">{l.label}</span>
                    <FiExternalLink className="text-ink-soft" size={16} />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal variant="right">
            <div className="relative h-full overflow-hidden rounded-3xl bg-brand-gradient p-8 text-white shadow-elevated">
              <Blob color="white" size={220} className="-right-10 -top-10 opacity-20" />
              <div className="relative">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-primary ring-1 ring-white/20">
                  <FiAward size={22} />
                </span>
                <h3 className="mt-5 text-xl font-bold text-white">Veterans Affairs Canada</h3>
                <p className="mt-3 leading-relaxed text-primary-soft/85 text-pretty">
                  {links.veteransNote}
                </p>
                <a
                  href="https://www.veterans.gc.ca/eng"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-secondary shadow-soft transition-all hover:shadow-glow"
                >
                  Visit Veterans Affairs <FiExternalLink size={15} />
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
                Have a question about caring for your family member?
              </h2>
              <p className="mt-4 text-primary-soft/85">
                Our care team is here to listen and help you find the right support — 24/7
                across Atlantic Canada.
              </p>
              <div className="mt-8">
                <Button to="/contact" variant="light" size="lg" withArrow>
                  Contact Us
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
export default function Resource() {
  const { hero } = resourcePage
  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        lead={hero.lead}
        current="Resource"
      >
        <div className="mt-8">
          <Button href={resourcePage.blogCta.href} variant="light" size="lg" withArrow>
            <FiBookOpen size={18} /> {resourcePage.blogCta.label}
          </Button>
        </div>
      </PageHero>

      <Intro />
      <AboutSharon />
      <Archive />
      <Links />
      <ClosingCTA />
    </>
  )
}