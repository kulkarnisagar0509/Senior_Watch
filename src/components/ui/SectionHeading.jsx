import Reveal from './Reveal'

/**
 * SectionHeading — eyebrow + display title + subtitle.
 * align: 'center' | 'left' | 'right'
 * tone: 'dark' (for use on dark/green backgrounds) or 'light' (default)
 */
export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  tone = 'light',
  className = '',
}) {
  const alignment =
    align === 'left'
      ? 'text-left mx-0'
      : align === 'right'
        ? 'text-right ml-auto'
        : 'text-center mx-auto'

  const onDark = tone === 'dark'
  const eyebrowColor = onDark ? 'text-primary' : 'text-secondary'
  const titleColor = onDark ? 'text-white' : 'text-ink'
  const subtitleColor = onDark ? 'text-primary-soft/80' : 'text-ink-muted'

  return (
    <div className={`max-w-2xl ${alignment} ${className}`}>
      {eyebrow && (
        <Reveal variant="up">
          <span className={`eyebrow ${eyebrowColor}`}>
            <span className={`h-px w-7 ${onDark ? 'bg-primary/60' : 'bg-secondary/40'}`} />
            {eyebrow}
          </span>
        </Reveal>
      )}
      <Reveal variant="up" delay={0.05}>
        <h2 className={`mt-4 text-h2 font-bold ${titleColor} text-balance`}>{title}</h2>
      </Reveal>
      {subtitle && (
        <Reveal variant="up" delay={0.1}>
          <p className={`mt-5 text-lg leading-relaxed ${subtitleColor} text-pretty`}>{subtitle}</p>
        </Reveal>
      )}
    </div>
  )
}