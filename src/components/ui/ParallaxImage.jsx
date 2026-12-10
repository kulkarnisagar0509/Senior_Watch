import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

/**
 * ParallaxImage — subtle vertical parallax for background imagery.
 * The image translates slower than the scroll, adding depth without
 * distraction. Pass an oversized image (height > container) so the
 * parallax never reveals edges.
 */
export default function ParallaxImage({
  src,
  fallback,
  alt = '',
  className = '',
  imgClassName = '',
  offset = 80, // px of parallax travel
  scale = 1.18,
}) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [`-${offset}px`, `${offset}px`])

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        onError={(e) => fallback && (e.currentTarget.src = fallback)}
        style={{ y, scale }}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  )
}