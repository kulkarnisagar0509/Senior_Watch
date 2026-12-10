import { Link } from 'react-router-dom'
import { FiMapPin, FiPhone, FiMail, FiClock, FiArrowRight } from 'react-icons/fi'
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from 'react-icons/fa'
import { company, footer } from '../../data/content'

const socials = [
  { icon: FaFacebookF, label: 'Facebook', href: '#' },
  { icon: FaInstagram, label: 'Instagram', href: '#' },
  { icon: FaLinkedinIn, label: 'LinkedIn', href: '#' },
  { icon: FaYoutube, label: 'YouTube', href: '#' },
]

/**
 * Footer — rich dark green footer with brand, links, contact, socials.
 */
export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-secondary-deep text-primary-soft">
      {/* Top accent */}
      <div className="h-1 w-full bg-primary-gradient" />
      <div className="pointer-events-none absolute -right-20 top-10 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />

      <div className="container-page relative py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link to="/" className="flex items-center" aria-label="SeniorWatch home">
              <img src="/logo_bg.png" alt="SeniorWatch logo" className="h-16 w-auto" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-primary-soft/75">
              Compassionate, personalized in-home and in-hospital senior care, 24/7 across
              Atlantic Canada — proudly serving families for {company.yearsServing} years.
            </p>

            {/* Socials */}
            <div className="mt-6 flex gap-3">
              {socials.map((s) => {
                const Icon = s.icon
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/20 text-primary-soft transition-colors hover:border-primary hover:bg-primary hover:text-secondary"
                  >
                    <Icon size={16} />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Company links */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-bold uppercase tracking-[0.16em] text-primary">
              {footer.columns[0].title}
            </h4>
            <ul className="mt-5 space-y-3">
              {footer.columns[0].links.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="group inline-flex items-center gap-1.5 text-sm text-primary-soft/80 transition-colors hover:text-white"
                  >
                    <FiArrowRight className="opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:mr-1" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-bold uppercase tracking-[0.16em] text-primary">Contact</h4>
            <ul className="mt-5 space-y-4 text-sm text-primary-soft/80">
              <li>
                <a href={company.phoneLocalHref} className="flex items-center gap-3 transition-colors hover:text-white">
                  <FiPhone className="shrink-0 text-primary" />
                  {company.phoneLocal}
                </a>
              </li>
              <li>
                <a href={company.phoneTollFreeHref} className="flex items-center gap-3 transition-colors hover:text-white">
                  <FiPhone className="shrink-0 text-primary" />
                  {company.phoneTollFree}
                </a>
              </li>
              <li>
                <a href={company.emailHref} className="flex items-center gap-3 transition-colors hover:text-white">
                  <FiMail className="shrink-0 text-primary" />
                  {company.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <FiClock className="mt-0.5 shrink-0 text-primary" />
                <span>24 hours · 7 days a week</span>
              </li>
            </ul>
          </div>

          {/* CTA card */}
          <div className="lg:col-span-3">
            <div className="rounded-3xl border border-primary/20 bg-white/5 p-6 backdrop-blur-sm">
              <h4 className="font-heading text-lg font-bold text-white">Need care today?</h4>
              <p className="mt-2 text-sm text-primary-soft/75">
                Speak with our care team and we'll help you find the right support.
              </p>
              <Link
                to="/contact"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-secondary transition-colors hover:bg-white"
              >
                Get in Touch <FiArrowRight />
              </Link>
              <a
                href={company.phoneLocalHref}
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full border border-primary/30 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                <FiPhone /> {company.phoneLocal}
              </a>
            </div>
          </div>
        </div>

        {/* Locations */}
        <div className="mt-14 border-t border-primary/15 pt-10">
          <h4 className="text-sm font-bold uppercase tracking-[0.16em] text-primary">Our Locations</h4>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {company.branches.map((b) => (
              <li key={b.region}>
                <a
                  href={b.mapsHref}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex h-full items-start gap-3 rounded-2xl border border-primary/15 bg-white/[0.03] p-4 transition-colors hover:border-primary/40 hover:bg-white/[0.07]"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
                    <FiMapPin size={16} />
                  </span>
                  <span className="min-w-0 text-sm leading-relaxed">
                    <span className="flex flex-wrap items-center gap-x-2 font-semibold text-white">
                      {b.region}
                      {b.headOffice && (
                        <span className="rounded-full bg-primary/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary">
                          Head Office
                        </span>
                      )}
                    </span>
                    <span className="mt-1 block text-primary-soft/75 group-hover:text-primary-soft">
                      {b.addressLine}
                      <br />
                      {b.cityLine}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-primary/15 pt-7 sm:flex-row">
          <p className="text-sm text-primary-soft/70">{footer.bottom}</p>
          <p className="text-xs text-primary-soft/50">
            New Brunswick · Nova Scotia · Prince Edward Island · Newfoundland and Labrador
          </p>
        </div>
      </div>
    </footer>
  )
}