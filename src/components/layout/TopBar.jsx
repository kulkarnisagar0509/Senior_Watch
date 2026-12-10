import { FiMapPin, FiPhone } from 'react-icons/fi'
import { company } from '../../data/content'

/**
 * TopBar — thin information bar above the header.
 * Light primary (soft green) background, location + phone numbers.
 */
export default function TopBar() {
  return (
    <div className="hidden border-b border-primary/40 bg-primary/60 text-secondary md:block">
      <div className="container-page flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-2 text-xs font-medium sm:text-[13px]">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          {company.branches.map((b) => (
            <a
              key={b.region}
              href={b.mapsHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-secondary-hover focus-ring rounded"
            >
              <FiMapPin className="shrink-0" />
              <span>{b.short}</span>
            </a>
          ))}
        </div>

        <div className="flex items-center gap-x-6 gap-y-1">
          <a
            href={company.phoneLocalHref}
            className="inline-flex items-center gap-2 transition-colors hover:text-secondary-hover focus-ring rounded"
          >
            <FiPhone className="shrink-0" />
            <span>{company.phoneLocal}</span>
          </a>
          <a
            href={company.phoneTollFreeHref}
            className="inline-flex items-center gap-2 transition-colors hover:text-secondary-hover focus-ring rounded"
          >
            <FiPhone className="shrink-0" />
            <span>{company.phoneTollFree}</span>
          </a>
        </div>
      </div>
    </div>
  )
}