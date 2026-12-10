import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiArrowRight } from 'react-icons/fi'

// motion-enhanced router Link (motion(Component) is deprecated in v11; use motion.create)
const MotionLink = motion.create(Link)

/**
 * Button — premium call-to-action.
 * Variants: primary | secondary | outline | outlineLight | ghost | light
 * Renders as a router <Link> (to), an anchor <a> (href), or a <button>.
 * All className is applied to the rendered element so layout utilities such
 * as w-full / shrink-0 behave as expected.
 */
const VARIANTS = {
  primary:
    'bg-brand-gradient text-white shadow-soft hover:shadow-glow',
  secondary:
    'bg-primary text-secondary hover:bg-primary-deep shadow-soft',
  outline:
    'bg-transparent text-secondary border border-secondary/30 hover:bg-secondary hover:text-white hover:border-secondary',
  outlineLight:
    'bg-transparent text-white border border-white/40 hover:bg-white hover:text-secondary hover:border-white',
  ghost: 'bg-transparent text-secondary hover:text-secondary-hover',
  light:
    'bg-white/95 text-secondary hover:bg-white shadow-soft hover:shadow-glow',
}

const SIZES = {
  sm: 'px-5 py-2.5 text-sm',
  md: 'px-7 py-3.5 text-sm',
  lg: 'px-8 py-4 text-base',
  xl: 'px-10 py-5 text-base',
}

const BASE =
  'group relative inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-tight transition-all duration-300 ease-out focus-ring overflow-hidden'

const MOTION = { whileHover: { y: -2 }, whileTap: { scale: 0.97 } }

export default function Button({
  to,
  href,
  children,
  variant = 'primary',
  size = 'md',
  withArrow = false,
  className = '',
  onClick,
  type = 'button',
  ...rest
}) {
  const classes = [
    BASE,
    VARIANTS[variant] || VARIANTS.primary,
    SIZES[size] || SIZES.md,
    className,
  ].join(' ')

  const inner = (
    <>
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
      {withArrow && (
        <FiArrowRight className="relative z-10 transition-transform duration-300 group-hover:translate-x-1" />
      )}
    </>
  )

  if (href) {
    return (
      <motion.a
        href={href}
        className={classes}
        onClick={onClick}
        {...MOTION}
        {...rest}
      >
        {inner}
      </motion.a>
    )
  }

  if (to) {
    return (
      <MotionLink
        to={to}
        className={classes}
        onClick={onClick}
        {...MOTION}
        {...rest}
      >
        {inner}
      </MotionLink>
    )
  }

  return (
    <motion.button
      type={type}
      className={classes}
      onClick={onClick}
      {...MOTION}
      {...rest}
    >
      {inner}
    </motion.button>
  )
}