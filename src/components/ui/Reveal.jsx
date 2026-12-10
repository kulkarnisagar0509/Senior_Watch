import { motion } from 'framer-motion'

/**
 * Reveal — reusable scroll-triggered animation wrapper.
 * Variants: 'up' | 'left' | 'right' | 'zoom' | 'blur'
 */
const VARIANTS = {
  up: { hidden: { opacity: 0, y: 32 }, show: { opacity: 1, y: 0 } },
  left: { hidden: { opacity: 0, x: 48 }, show: { opacity: 1, x: 0 } },
  right: { hidden: { opacity: 0, x: -48 }, show: { opacity: 1, x: 0 } },
  zoom: { hidden: { opacity: 0, scale: 0.92 }, show: { opacity: 1, scale: 1 } },
  blur: { hidden: { opacity: 0, y: 24, filter: 'blur(8px)' }, show: { opacity: 1, y: 0, filter: 'blur(0px)' } },
}

export default function Reveal({
  children,
  variant = 'up',
  delay = 0,
  duration = 0.7,
  once = true,
  className = '',
  as = 'div',
}) {
  const MotionTag = motion[as] || motion.div
  const v = VARIANTS[variant] || VARIANTS.up

  return (
    <MotionTag
      className={className}
      variants={{ hidden: v.hidden, show: v.show }}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount: 0.2 }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  )
}