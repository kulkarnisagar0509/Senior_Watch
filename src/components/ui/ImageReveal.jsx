import { useState } from 'react'
import { motion } from 'framer-motion'

/**
 * ImageReveal — premium on-scroll image entrance.
 * - Rounded frame with overflow hidden
 * - Image zooms from 1.15 → 1
 * - A soft overlay wipe sweeps across on reveal
 * - onError falls back to a branded SVG so nothing ever looks broken
 */
export default function ImageReveal({
  src,
  alt = '',
  fallback,
  className = '',
  imgClassName = '',
  rounded = 'rounded-3xl',
  delay = 0,
  overlay = true,
  loading = 'lazy',
}) {
  const [current, setCurrent] = useState(src)

  return (
    <motion.div
      initial={{ clipPath: 'inset(12% 0 12% 0)', opacity: 0.4 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0)', opacity: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay }}
      className={`relative overflow-hidden ${rounded} ${className}`}
    >
      <motion.img
        src={current}
        alt={alt}
        loading={loading}
        onError={() => fallback && setCurrent(fallback)}
        initial={{ scale: 1.18 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay }}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
      {overlay && (
        <motion.span
          aria-hidden
          initial={{ x: '-110%' }}
          whileInView={{ x: '110%' }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: delay + 0.1 }}
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/35 to-transparent"
        />
      )}
    </motion.div>
  )
}