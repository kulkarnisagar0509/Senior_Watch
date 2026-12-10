import { useState } from 'react'
import {
  FiMapPin,
  FiPhone,
  FiMail,
  FiPrinter,
  FiClock,
  FiCheckCircle,
  FiSend,
  FiAlertCircle,
  FiNavigation,
} from 'react-icons/fi'
import { contactPage, company } from '../data/content'
import { submitForm } from '../api/forms'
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
      {sub && (
        <p className="mt-4 text-lg text-ink-muted text-pretty">{sub}</p>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Contact info card                                                    */
/* ------------------------------------------------------------------ */
function InfoCard({ icon: Icon, title, children, accent = false }) {
  return (
    <div
      className={`card-premium h-full p-7 ${
        accent ? 'bg-bg-mint' : 'bg-white'
      }`}
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-soft">
        <Icon size={22} />
      </span>
      <h3 className="mt-5 text-lg font-bold text-ink">{title}</h3>
      <div className="mt-3 space-y-2 text-sm leading-relaxed text-ink-muted text-pretty">
        {children}
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Contact info column                                                  */
/* ------------------------------------------------------------------ */
function ContactInfo() {
  const { serviceAreas, availability } = contactPage

  return (
    <div className="space-y-6">
      {/* Get in touch — phone / email / fax */}
      <Reveal variant="left">
        <InfoCard icon={FiPhone} title="Get In Touch">
          <a href={company.emailHref} className="flex items-center gap-3 transition-colors hover:text-secondary">
            <FiMail className="shrink-0 text-secondary" size={16} />
            {company.email}
          </a>
          <a href={company.phoneLocalHref} className="flex items-center gap-3 transition-colors hover:text-secondary">
            <FiPhone className="shrink-0 text-secondary" size={16} />
            <span>
              <span className="text-ink-soft">Phone: </span>
              {company.phoneLocal}
            </span>
          </a>
          <a href={company.phoneTollFreeHref} className="flex items-center gap-3 transition-colors hover:text-secondary">
            <FiPhone className="shrink-0 text-secondary" size={16} />
            <span>
              <span className="text-ink-soft">Toll Free: </span>
              {company.phoneTollFree}
            </span>
          </a>
          <p className="flex items-center gap-3">
            <FiPrinter className="shrink-0 text-secondary" size={16} />
            <span>
              <span className="text-ink-soft">Fax: </span>
              {company.fax}
            </span>
          </p>
        </InfoCard>
      </Reveal>

      {/* Service areas + availability */}
      <Reveal variant="left" delay={0.1}>
        <div className="card-premium h-full bg-brand-gradient p-7 text-white shadow-elevated">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-primary ring-1 ring-white/20">
            <FiCheckCircle size={22} />
          </span>
          <h3 className="mt-5 text-lg font-bold text-white">
            Senior Watch serves
          </h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {serviceAreas.map((area) => (
              <li
                key={area}
                className="rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-sm font-medium text-primary-soft"
              >
                {area}
              </li>
            ))}
          </ul>
          <p className="mt-5 flex items-start gap-3 text-sm leading-relaxed text-primary-soft/85 text-pretty">
            <FiClock className="mt-0.5 shrink-0 text-primary" size={16} />
            {availability}
          </p>
        </div>
      </Reveal>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Contact form                                                         */
/* ------------------------------------------------------------------ */
function ContactForm() {
  const { form } = contactPage
  const [values, setValues] = useState({})
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [sendError, setSendError] = useState('')
  const [honeypot, setHoneypot] = useState('') // hidden spam trap

  const update = (name, val) => {
    setValues((v) => ({ ...v, [name]: val }))
    if (errors[name]) setErrors((e) => ({ ...e, [name]: undefined }))
  }

  const validate = () => {
    const next = {}
    form.fields.forEach((f) => {
      const val = (values[f.name] || '').trim()
      if (f.required && !val) {
        next[f.name] = `${f.label} is required.`
      } else if (f.type === 'email' && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        next[f.name] = 'Please enter a valid email address.'
      } else if (f.type === 'tel' && val && !/^[+\d][\d\s().-]{6,}$/.test(val)) {
        next[f.name] = 'Please enter a valid phone number.'
      }
    })
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    if (submitting || !validate()) return
    setSubmitting(true)
    setSendError('')
    try {
      await submitForm('contact', { ...values, website: honeypot })
      setValues({})
      setSubmitted(true)
    } catch (err) {
      if (err.fields) setErrors(err.fields)
      setSendError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  const inputBase =
    'w-full rounded-2xl border bg-white px-5 py-3.5 text-sm font-medium text-ink placeholder:text-ink-soft/60 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-secondary/30'

  if (submitted) {
    return (
      <div className="relative flex h-full min-h-[420px] flex-col items-center justify-center overflow-hidden rounded-3xl border border-secondary/10 bg-white p-10 text-center shadow-elevated">
        <Blob color="primary" size={240} className="-right-10 -top-10 opacity-40" />
        <div className="relative">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-gradient text-white shadow-soft">
            <FiCheckCircle size={34} />
          </span>
          <h3 className="mt-6 text-h3 font-bold text-ink text-balance">
            {form.successTitle}
          </h3>
          <p className="mx-auto mt-4 max-w-sm leading-relaxed text-ink-muted text-pretty">
            {form.successBody}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button onClick={() => setSubmitted(false)} variant="outline" size="sm">
              Send another message
            </Button>
            <a
              href={company.phoneLocalHref}
              className="inline-flex items-center gap-2 rounded-full bg-brand-gradient px-6 py-3 text-sm font-semibold text-white shadow-soft transition-all hover:shadow-glow"
            >
              <FiPhone size={16} /> {company.phoneLocal}
            </a>
          </div>
        </div>
      </div>
    )
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="relative h-full overflow-hidden rounded-3xl border border-secondary/10 bg-white p-7 shadow-elevated sm:p-9"
    >
      <Blob color="primary" size={200} className="-right-12 -top-12 opacity-30" />
      <div className="relative">
        <h3 className="text-h3 font-bold text-ink text-balance">{form.heading}</h3>
        <p className="mt-3 leading-relaxed text-ink-muted text-pretty">{form.subheading}</p>

        <div className="mt-7 space-y-5">
          {form.fields.map((f) => {
            const error = errors[f.name]
            const fieldClass = `${inputBase} ${
              error
                ? 'border-red-400 focus:border-red-400'
                : 'border-secondary/15 focus:border-secondary'
            }`
            return (
              <div key={f.name}>
                <label htmlFor={f.name} className="block text-sm font-semibold text-ink">
                  {f.label}
                  {f.required && <span className="text-secondary"> *</span>}
                </label>
                {f.type === 'textarea' ? (
                  <textarea
                    id={f.name}
                    name={f.name}
                    rows={4}
                    placeholder={f.placeholder}
                    value={values[f.name] || ''}
                    onChange={(e) => update(f.name, e.target.value)}
                    className={`${fieldClass} resize-none`}
                  />
                ) : (
                  <input
                    id={f.name}
                    name={f.name}
                    type={f.type}
                    placeholder={f.placeholder}
                    value={values[f.name] || ''}
                    onChange={(e) => update(f.name, e.target.value)}
                    className={fieldClass}
                  />
                )}
                {error && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-500">
                    <FiAlertCircle size={13} /> {error}
                  </p>
                )}
              </div>
            )
          })}
        </div>

        {/* Honeypot — hidden from people, bots fill it */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor="website">Website</label>
          <input
            id="website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        {sendError && (
          <p
            role="alert"
            className="mt-6 flex items-start gap-2 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-600"
          >
            <FiAlertCircle className="mt-0.5 shrink-0" size={15} /> {sendError}
          </p>
        )}

        <div className="mt-7 flex items-center justify-between gap-4">
          <p className="hidden text-xs text-ink-soft sm:block">
            <span className="text-secondary">*</span> Required fields
          </p>
          <Button type="submit" size="lg" withArrow disabled={submitting} className="w-full sm:w-auto">
            <FiSend className="relative z-10" size={16} />
            {submitting ? 'Sending…' : form.submitLabel}
          </Button>
        </div>
      </div>
    </form>
  )
}

/* ------------------------------------------------------------------ */
/* Main contact section                                                 */
/* ------------------------------------------------------------------ */
function MainContact() {
  return (
    <section className="relative overflow-hidden bg-bg-white section-y">
      <Blob color="primary" size={320} className="-right-20 top-20 opacity-25" />
      <Container className="relative">
        <Reveal variant="up">
          <SectionHeading
            eyebrow="Reach Our Care Team"
            title="We're Here To Help"
            sub="Whether you need care today or simply have a question, our team is ready to listen — 24 hours a day, 7 days a week."
            center
          />
        </Reveal>

        <div className="mt-14 grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
          <ContactInfo />
          <Reveal variant="right" delay={0.05}>
            <ContactForm />
          </Reveal>
        </div>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Office locations                                                     */
/* ------------------------------------------------------------------ */
function Locations() {
  return (
    <section id="locations" className="relative scroll-mt-24 bg-bg-mint section-y">
      <Container>
        <Reveal variant="up">
          <SectionHeading
            eyebrow="Visit Us"
            title="Our Locations"
            sub="Senior Watch has offices across Atlantic Canada. Drop by, or get directions to the one nearest you."
            center
          />
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {company.branches.map((b, i) => (
            <Reveal key={b.region} variant="up" delay={i * 0.05} className="h-full">
              <div className="card-premium flex h-full flex-col bg-white p-7">
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-gradient text-white shadow-soft">
                    <FiMapPin size={22} />
                  </span>
                  {b.headOffice && (
                    <span className="rounded-full bg-primary/40 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-secondary">
                      Head Office
                    </span>
                  )}
                </div>
                <h3 className="mt-5 text-lg font-bold leading-snug text-ink text-balance">{b.region}</h3>
                <div className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">
                  <p className="font-medium text-ink">{b.addressLine}</p>
                  <p>{b.cityLine}</p>
                </div>
                <a
                  href={b.mapsHref}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 inline-flex items-center gap-2 border-t border-secondary/10 pt-4 text-sm font-semibold text-secondary transition-colors hover:text-secondary-hover"
                >
                  <FiNavigation size={15} /> Get directions
                </a>
              </div>
            </Reveal>
          ))}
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
                Need care today?
              </h2>
              <p className="mt-4 text-primary-soft/85">
                Speak with our care team right now — we're available 24/7 across
                Atlantic Canada.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <a
                  href={company.phoneLocalHref}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-base font-semibold text-secondary shadow-soft transition-all hover:shadow-glow"
                >
                  <FiPhone size={18} /> {company.phoneLocal}
                </a>
                <a
                  href={company.phoneTollFreeHref}
                  className="inline-flex items-center gap-2 rounded-full border border-white/40 px-8 py-4 text-base font-semibold text-white transition-colors hover:bg-white hover:text-secondary"
                >
                  <FiPhone size={18} /> Toll Free {company.phoneTollFree}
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
export default function Contact() {
  const { hero } = contactPage
  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        lead={hero.lead}
        current="Contact"
      >
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={company.phoneLocalHref}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-primary-soft backdrop-blur-sm transition-colors hover:bg-white/10"
          >
            <FiPhone size={15} /> {company.phoneLocal}
          </a>
          <a
            href={company.emailHref}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-primary-soft backdrop-blur-sm transition-colors hover:bg-white/10"
          >
            <FiMail size={15} /> {company.email}
          </a>
          <a
            href="#locations"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-primary-soft backdrop-blur-sm transition-colors hover:bg-white/10"
          >
            <FiMapPin size={15} /> {company.branches.length} Locations in Atlantic Canada
          </a>
        </div>
      </PageHero>

      <MainContact />
      <Locations />
      <ClosingCTA />
    </>
  )
}