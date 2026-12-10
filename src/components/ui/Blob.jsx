/**
 * Blob — decorative blurred gradient orb for layered backgrounds.
 * Purely ornamental (aria-hidden).
 */
export default function Blob({ className = '', color = 'primary', size = 320 }) {
  const fills = {
    primary: 'rgba(228,237,182,0.55)',
    secondary: 'rgba(79,130,117,0.28)',
    white: 'rgba(255,255,255,0.35)',
  }
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute rounded-full blur-3xl ${className}`}
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle at 30% 30%, ${fills[color] || fills.primary} 0%, transparent 70%)`,
      }}
    />
  )
}