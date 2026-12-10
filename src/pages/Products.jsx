import { FiBookOpen, FiArrowRight, FiPlayCircle, FiMail } from 'react-icons/fi'
import { productsPage, educationalVideos, company } from '../data/content'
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
/* Product categories                                                   */
/* ------------------------------------------------------------------ */
function Categories() {
  const { categories } = productsPage
  return (
    <section className="bg-bg-white section-y">
      <Container>
        <Reveal variant="up">
          <SectionHeading
            eyebrow="Shop by Category"
            title="Everything for better senior care"
            sub="Browse our four product categories — from professional foot care supplies to caregiver gift certificates."
            center
          />
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c, i) => {
            const Icon = c.icon
            return (
              <Reveal variant="up" delay={(i % 4) * 0.05} key={c.title}>
                <div className="card-premium group flex h-full flex-col p-7">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-secondary transition-colors duration-300 group-hover:bg-brand-gradient group-hover:text-white">
                    <Icon size={26} />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-ink text-balance">{c.title}</h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink-muted text-pretty">
                    {c.body}
                  </p>
                  <a
                    href="#"
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-secondary transition-colors hover:text-secondary-hover"
                  >
                    {c.ctaLabel}
                    <FiArrowRight
                      className="transition-transform duration-300 group-hover:translate-x-1"
                      size={15}
                    />
                  </a>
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
/* Foot care videos feature                                              */
/* ------------------------------------------------------------------ */
function Videos() {
  const { cards } = educationalVideos
  const { videosNote, careEdCta } = productsPage
  return (
    <section className="bg-bg-mint section-y">
      <Container>
        <Reveal variant="up">
          <SectionHeading
            eyebrow="Featured"
            title="Our “How-To” Foot Care Videos"
            sub="A preview of the instructional videos available in our Foot Care Videos collection."
            center
          />
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {cards.map((v, i) => (
            <Reveal variant="up" delay={i * 0.05} key={v.title}>
              <div className="card-premium group overflow-hidden">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={v.image}
                    alt={v.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-ink/30 transition-colors duration-300 group-hover:bg-ink/40">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-secondary shadow-elevated transition-transform duration-300 group-hover:scale-110">
                      <FiPlayCircle size={32} />
                    </span>
                  </div>
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold uppercase tracking-wider text-secondary shadow-soft">
                    {v.lesson}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-ink text-balance">{v.title}</h3>
                  <a
                    href="#"
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-secondary transition-colors hover:text-secondary-hover"
                  >
                    {v.button.label}
                    <FiArrowRight size={15} />
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal variant="up" className="mt-10">
          <div className="flex flex-col items-center gap-5 rounded-3xl border border-secondary/10 bg-white p-7 text-center shadow-soft sm:flex-row sm:justify-between sm:text-left">
            <p className="flex items-start gap-3 text-sm leading-relaxed text-ink-muted text-pretty">
              <FiBookOpen className="mt-0.5 shrink-0 text-secondary" size={18} />
              {videosNote}
            </p>
            <Button to={careEdCta.to} size="sm" withArrow className="shrink-0">
              {careEdCta.label}
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Gift certificates highlight                                           */
/* ------------------------------------------------------------------ */
function GiftHighlight() {
  const gift = productsPage.categories.find((c) => c.title === 'Gift Certificates')
  const Icon = gift.icon
  return (
    <section className="relative overflow-hidden bg-secondary-deep section-y">
      <div className="absolute inset-0 bg-linegrid opacity-[0.15] mix-blend-overlay" />
      <Blob color="primary" size={340} className="-right-12 top-0 opacity-30" />
      <Container className="relative">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal variant="up">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-primary ring-1 ring-primary/20">
              <Icon size={26} />
            </span>
          </Reveal>
          <Reveal variant="up" delay={0.05}>
            <h2 className="mt-6 text-h2 font-bold text-white text-balance">
              Give the gift of care
            </h2>
          </Reveal>
          <Reveal variant="up" delay={0.1}>
            <p className="mt-5 leading-relaxed text-primary-soft/85 text-pretty">
              {gift.body}
            </p>
          </Reveal>
          <Reveal variant="up" delay={0.15}>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Button href="#" variant="light" size="lg" withArrow>
                {gift.ctaLabel}
              </Button>
              <a
                href={company.emailHref}
                className="inline-flex items-center gap-2 rounded-full border border-white/40 px-8 py-4 text-base font-semibold text-white transition-colors hover:bg-white hover:text-secondary"
              >
                <FiMail size={18} /> Ask about gift cards
              </a>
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
  const { closing } = productsPage
  return (
    <section className="bg-bg-white section-y">
      <Container>
        <Reveal variant="up">
          <div className="relative overflow-hidden rounded-[2rem] bg-brand-gradient px-8 py-14 text-center shadow-elevated sm:px-12">
            <Blob color="white" size={260} className="-right-10 -top-10 opacity-20" />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-h2 font-bold text-white text-balance">{closing.heading}</h2>
              <p className="mt-4 text-primary-soft/85 text-pretty">{closing.body}</p>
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
export default function Products() {
  const { hero } = productsPage
  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        lead={hero.lead}
        current="Products"
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-primary-soft backdrop-blur-sm">
            <FiPlayCircle size={15} /> Instructional videos
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-primary-soft backdrop-blur-sm">
            <FiBookOpen size={15} /> Books & manuals
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-primary-soft backdrop-blur-sm">
            Care-Ed approved
          </span>
        </div>
      </PageHero>

      <Categories />
      <Videos />
      <GiftHighlight />
      <ClosingCTA />
    </>
  )
}