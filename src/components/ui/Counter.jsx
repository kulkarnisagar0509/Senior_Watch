import { useEffect, useRef, useState } from 'react'
import { useInView, animate } from 'framer-motion'

/**
 * Counter — animates a number from 0 → value when scrolled into view.
 * Non-numeric values (e.g. "24/7") are rendered as-is, no animation.
 */
export default function Counter({ value, duration = 1.6, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const isNumber = /^\d+$/.test(String(value).trim())
  const target = isNumber ? parseInt(value, 10) : 0
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView || !isNumber) return
    const controls = animate(0, target, {
      duration,
      ease: 'easeOut',
      onUpdate: (v) => setDisplay(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, isNumber, target, duration])

  return (
    <span ref={ref} className={className}>
      {isNumber ? display : value}
    </span>
  )
}