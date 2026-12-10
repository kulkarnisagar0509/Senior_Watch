import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { FiPhone, FiStar } from 'react-icons/fi'
import { hero, company } from '../../data/content'
import Button from '../ui/Button'
import ImageReveal from '../ui/ImageReveal'
import Blob from '../ui/Blob'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
}
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } },
}

/**
 * Hero — split layout (content left / image right) on a dark gradient.
 * Sized to fit one screen below the sticky TopBar + Header chrome.
 */
export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })
  // Subtle parallax on content (rises + fades as you scroll past hero)
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -80])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 60])
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -120])

  return (
    <section
      ref={ref}
      className="relative flex min-h-[calc(100svh-5rem)] items-center overflow-hidden bg-gradient-to-br from-secondary-deep via-secondary to-secondary-deep lg:h-[calc(100svh-5rem)]"
    >
      {/* Depth layers */}
      <div className="absolute inset-0 bg-linegrid opacity-[0.3] mix-blend-overlay" />
      <Blob color="primary" size={440} className="-left-24 -top-24 opacity-50 animate-float-slow" />
      <Blob color="secondary" size={360} className="right-[2%] bottom-[6%] opacity-40 animate-float" />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        style={{ y: contentY, opacity: contentOpacity }}
        className="container-page relative z-10 py-8 lg:py-6"
      >
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Content */}
          <div className="max-w-2xl">
            <motion.span
              variants={item}
              className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary backdrop-blur-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-primary" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              {hero.eyebrow}
            </motion.span>

            <motion.h1
              variants={item}
              className="mt-5 text-display font-extrabold text-white text-shadow-hero text-balance"
            >
              {hero.headlinePre}{' '}
              <span className="relative inline-block">
                <span className="gradient-text-light font-extrabold [filter:drop-shadow(0_0_26px_rgba(228,237,182,0.45))]">
                  {hero.headlineHighlight}
                </span>
                <span className="absolute -bottom-1 left-0 h-1.5 w-full rounded-full bg-gradient-to-r from-primary to-primary-deep" />
              </span>
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-4 max-w-xl text-base leading-relaxed text-white/85 text-pretty sm:text-lg"
            >
              {hero.subheading}
            </motion.p>

            <motion.div variants={item} className="mt-6 flex flex-wrap items-center gap-4">
              <Button to={hero.primaryButton.to} variant="primary" size="lg" withArrow className="shadow-glow">
                {hero.primaryButton.label}
              </Button>
              <Button to={hero.secondaryButton.to} variant="light" size="lg">
                {hero.secondaryButton.label}
              </Button>
              <a
                href={company.phoneLocalHref}
                className="group ml-1 inline-flex items-center gap-2.5 text-sm font-semibold text-white/90 transition-colors hover:text-primary"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 backdrop-blur-sm transition-colors group-hover:bg-white/15">
                  <FiPhone size={16} />
                </span>
                {company.phoneLocal}
              </a>
            </motion.div>
          </div>

          {/* Image — one framed focal image with layered accents + trust card */}
          <motion.div style={{ y: imageY }} className="relative mt-2 lg:mt-0">
            {/* Offset accent frame + gradient block (desktop only) */}
            <div className="absolute -left-5 -top-5 hidden h-[94%] w-[88%] rounded-3xl border-2 border-primary/50 lg:block" />
            <div className="absolute -bottom-6 -right-4 hidden h-40 w-40 rounded-3xl bg-primary-gradient opacity-90 lg:block" />

            <ImageReveal
              src={company.heroImage}
              fallback={company.heroFallback}
              alt="SeniorWatch caregiver assisting a senior"
              className="relative z-10 h-[clamp(260px,38vh,360px)] w-full shadow-elevated lg:h-[clamp(320px,40vh,460px)]"
              delay={0.15}
              loading="eager"
            />

            {/* Floating trust card — absolute on desktop, static below image on small screens */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              style={{ y: cardY }}
              className="relative z-20 mt-4 w-full sm:w-80 lg:absolute lg:-bottom-8 lg:-left-6 lg:mt-0"
            >
              <div className="glass rounded-3xl p-6 shadow-elevated">
                <span className="inline-flex rounded-full bg-primary px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-secondary">
                  {hero.floatingCard.badge}
                </span>
                <div className="mt-4 flex items-center gap-1 text-primary">
                  {[...Array(5)].map((_, i) => (
                    <FiStar key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                <p className="mt-3 text-base font-semibold leading-snug text-white">
                  {hero.floatingCard.title}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-white/70">{hero.floatingCard.meta}</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}