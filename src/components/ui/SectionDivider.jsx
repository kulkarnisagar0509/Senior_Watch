/**
 * SectionDivider — smooth curved SVG separator for premium section transitions.
 * fill: tailwind color name token mapped to hex (default white).
 * flip: mirror vertically (for bottom curves).
 */
const FILLS = {
  white: '#ffffff',
  cream: '#faf9f1',
  mint: '#f3f6ea',
  light: '#f8f8f8',
  secondary: '#3d6a5c',
  'secondary-deep': '#2f5649',
}

export default function SectionDivider({
  fill = 'white',
  flip = false,
  className = '',
  variant = 'wave',
}) {
  const color = FILLS[fill] || '#ffffff'
  const paths = {
    wave: 'M0,64 C320,128 640,0 1280,64 L1280,128 L0,128 Z',
    curve: 'M0,96 C480,32 800,32 1280,96 L1280,128 L0,128 Z',
    slope: 'M0,128 L1280,40 L1280,128 Z',
  }
  const d = paths[variant] || paths.wave

  return (
    <div
      aria-hidden
      className={`pointer-events-none w-full overflow-hidden leading-[0] ${flip ? 'rotate-180' : ''} ${className}`}
    >
      <svg
        viewBox="0 0 1280 128"
        preserveAspectRatio="none"
        className="h-[60px] w-full sm:h-[90px]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d={d} fill={color} />
      </svg>
    </div>
  )
}