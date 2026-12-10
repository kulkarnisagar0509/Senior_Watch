import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FiChevronDown, FiMenu, FiX, FiPhone } from 'react-icons/fi'
import { navigation, company } from '../../data/content'
import Button from '../ui/Button'

/**
 * Header — sticky, shrinks slightly on scroll.
 * Desktop: horizontal nav with hover dropdowns + Contact Us CTA.
 * Mobile: slide-in drawer with accordion sub-menus.
 */
export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openMobileGroup, setOpenMobileGroup] = useState(null)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false)
    setOpenMobileGroup(null)
  }, [location.pathname])

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const pathname = location.pathname
  const isExact = (to) => to === pathname
  // A nav group is "active" when the current route is its own page or one of its children
  const isSectionActive = (item) =>
    (item.to && isExact(item.to)) ||
    (item.children && item.children.some((c) => isExact(c.to)))

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 shadow-soft backdrop-blur-md'
          : 'bg-white/95 shadow-[0_2px_12px_-8px_rgba(45,45,45,0.08)]'
      }`}
    >
      <div
        className={`container-page flex items-center justify-between transition-all duration-300 ${
          scrolled ? 'h-[64px]' : 'h-[80px]'
        }`}
      >
        {/* Logo */}
        <Link to="/" className="flex items-center focus-ring rounded-lg" aria-label="SeniorWatch home">
          <img
            src={company.logo}
            alt="SeniorWatch logo"
            className={`w-auto transition-all duration-300 ${scrolled ? 'h-12' : 'h-16'}`}
          />
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navigation.map((item) =>
            item.children ? (
              <DesktopDropdown key={item.label} item={item} active={isSectionActive(item)} pathname={pathname} />
            ) : (
              <NavItem key={item.label} to={item.to} active={isExact(item.to)}>
                {item.label}
              </NavItem>
            ),
          )}
        </nav>

        {/* Right CTA + mobile toggle */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <Button to="/contact" size={scrolled ? 'sm' : 'md'} withArrow>
              Contact Us
            </Button>
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-secondary transition-colors hover:bg-primary/60 focus-ring lg:hidden"
          >
            {mobileOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 top-[64px] z-40 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-ink/30 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <motion.nav
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 280 }}
              className="absolute right-0 top-0 flex h-full w-[88%] max-w-sm flex-col overflow-y-auto bg-white p-6 shadow-elevated"
            >
              <div className="flex items-center justify-between pb-5">
                <span className="font-heading text-lg font-bold text-secondary">Menu</span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full text-secondary hover:bg-primary/60 focus-ring"
                >
                  <FiX size={20} />
                </button>
              </div>

              <div className="flex flex-col gap-1">
                {navigation.map((item) =>
                  item.children ? (
                    <MobileAccordion
                      key={item.label}
                      item={item}
                      open={openMobileGroup === item.label}
                      onToggle={() =>
                        setOpenMobileGroup((g) => (g === item.label ? null : item.label))
                      }
                      active={isSectionActive(item)}
                      pathname={pathname}
                    />
                  ) : (
                    <Link
                      key={item.label}
                      to={item.to}
                      className={`rounded-xl px-4 py-3 font-medium transition-colors ${
                        isExact(item.to)
                          ? 'bg-primary/50 text-secondary'
                          : 'text-ink hover:bg-primary/50 hover:text-secondary'
                      }`}
                    >
                      {item.label}
                    </Link>
                  ),
                )}
              </div>

              <div className="mt-auto pt-6">
                <Button to="/contact" size="lg" withArrow className="w-full">
                  Contact Us
                </Button>
                <div className="mt-5 space-y-2 text-sm text-ink-muted">
                  <a href={company.phoneLocalHref} className="flex items-center gap-2 hover:text-secondary">
                    <FiPhone /> {company.phoneLocal}
                  </a>
                  <a href={company.phoneTollFreeHref} className="flex items-center gap-2 hover:text-secondary">
                    <FiPhone /> {company.phoneTollFree}
                  </a>
                </div>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

/* ---------------------------------------------------------------- */
/* Desktop sub-components                                             */
/* ---------------------------------------------------------------- */
function NavItem({ to, children, active = false }) {
  return (
    <Link
      to={to}
      className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors focus-ring ${
        active
          ? 'text-secondary'
          : 'text-ink-muted hover:text-secondary'
      }`}
    >
      {children}
      {active && (
        <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-secondary" />
      )}
    </Link>
  )
}

function DesktopDropdown({ item, active = false, pathname }) {
  const [open, setOpen] = useState(false)
  let closeTimer
  const onEnter = () => {
    clearTimeout(closeTimer)
    setOpen(true)
  }
  const onLeave = () => {
    closeTimer = setTimeout(() => setOpen(false), 120)
  }

  const parentClass = `flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition-colors focus-ring ${
    active ? 'text-secondary' : 'text-ink-muted hover:text-secondary'
  }`

  return (
    <div className="relative" onMouseEnter={onEnter} onMouseLeave={onLeave}>
      {item.to ? (
        <Link to={item.to} className={parentClass} aria-expanded={open}>
          {item.label}
          <FiChevronDown
            className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
            size={14}
          />
        </Link>
      ) : (
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className={parentClass}
          aria-expanded={open}
        >
          {item.label}
          <FiChevronDown
            className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
            size={14}
          />
        </button>
      )}

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="absolute left-1/2 top-full z-50 mt-1 w-64 -translate-x-1/2"
          >
            <div className="overflow-hidden rounded-2xl border border-secondary/10 bg-white p-2 shadow-elevated">
              {item.children.map((child) => {
                const childActive = child.to === pathname
                return (
                  <Link
                    key={child.label}
                    to={child.to}
                    className={`block rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                      childActive
                        ? 'bg-primary/50 text-secondary'
                        : 'text-ink-muted hover:bg-primary/50 hover:text-secondary'
                    }`}
                  >
                    {child.label}
                  </Link>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function MobileAccordion({ item, open, onToggle, active = false, pathname }) {
  return (
    <div className="rounded-xl">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left font-medium transition-colors ${
          active
            ? 'text-secondary'
            : 'text-ink hover:bg-primary/50 hover:text-secondary'
        }`}
      >
        {item.label}
        <FiChevronDown className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`} size={16} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="flex flex-col gap-0.5 pl-4 pr-2 pb-1">
              {item.children.map((child) => {
                const childActive = child.to === pathname
                return (
                  <Link
                    key={child.label}
                    to={child.to}
                    className={`rounded-lg px-4 py-2.5 text-sm transition-colors ${
                      childActive
                        ? 'bg-primary/50 font-medium text-secondary'
                        : 'text-ink-muted hover:bg-primary/40 hover:text-secondary'
                    }`}
                  >
                    {child.label}
                  </Link>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}