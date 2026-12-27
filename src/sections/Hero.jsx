import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { FiArrowDown, FiArrowRight, FiDownload } from 'react-icons/fi'
import { MdEmail } from 'react-icons/md'
import { profile } from '../data/profile'

// Lazy-load the Three.js canvas so the hero text paints before the 3D bundle downloads.
const SceneCanvas = lazy(() => import('../components/3d/SceneCanvas'))

// Phrases typed after "I build ..." (outside the component so the array stays stable).
const TYPED_PHRASES = [
  'scalable full-stack web apps.',
  'RESTful APIs with Node & Express.',
  'clean, responsive React UIs.',
  'AI-powered & data-driven products.',
]

// Types and deletes the given phrases in a loop; shows the first phrase statically when disabled.
function useTypewriter(phrases, enabled) {
  const [text, setText] = useState('')

  useEffect(() => {
    if (!enabled) {
      return undefined
    }

    let phraseIndex = 0
    let charIndex = 0
    let deleting = false
    let timer

    const tick = () => {
      const phrase = phrases[phraseIndex]
      charIndex += deleting ? -1 : 1
      setText(phrase.slice(0, charIndex))

      let delay = deleting ? 35 : 70
      if (!deleting && charIndex === phrase.length) {
        deleting = true
        delay = 1800
      } else if (deleting && charIndex === 0) {
        deleting = false
        phraseIndex = (phraseIndex + 1) % phrases.length
        delay = 350
      }
      timer = setTimeout(tick, delay)
    }

    timer = setTimeout(tick, 700)
    return () => clearTimeout(timer)
  }, [phrases, enabled])

  return enabled ? text : phrases[0]
}

// Canvas particle network: soft dots drift slowly and link up when they pass close to each other.
function ParticleField({ reducedMotion }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    const color =
      getComputedStyle(document.documentElement)
        .getPropertyValue('--accent')
        .trim() || '#ffffff'
    const LINK_DISTANCE = 130

    let width = 0
    let height = 0
    let particles = []
    let frameId = 0
    let visible = true

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      ctx.fillStyle = color
      ctx.strokeStyle = color
      ctx.lineWidth = 0.6

      // Links between nearby particles; closer pairs get a stronger line.
      for (let i = 0; i < particles.length; i += 1) {
        for (let j = i + 1; j < particles.length; j += 1) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.hypot(dx, dy)
          if (dist < LINK_DISTANCE) {
            ctx.globalAlpha = (1 - dist / LINK_DISTANCE) * 0.3
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.stroke()
          }
        }
      }

      // The dots themselves.
      ctx.globalAlpha = 0.75
      particles.forEach((p) => {
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      })
    }

    const step = () => {
      particles.forEach((p) => {
        p.x += p.vx
        p.y += p.vy
        // Wrap around the edges so particles never leave the hero.
        if (p.x < -10) p.x = width + 10
        if (p.x > width + 10) p.x = -10
        if (p.y < -10) p.y = height + 10
        if (p.y > height + 10) p.y = -10
      })
    }

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const count = Math.max(28, Math.min(70, Math.round((width * height) / 20000)))
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 1.1,
        vy: (Math.random() - 0.5) * 1.1,
        r: 1 + Math.random() * 1.4,
      }))
      draw()
    }

    const loop = () => {
      if (visible) {
        step()
        draw()
      }
      frameId = requestAnimationFrame(loop)
    }

    resize()
    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas.parentElement)

    // Skip drawing while the hero is scrolled out of view; reduced motion keeps one still frame.
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    visibilityObserver.observe(canvas)

    if (!reducedMotion) frameId = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(frameId)
      resizeObserver.disconnect()
      visibilityObserver.disconnect()
    }
  }, [reducedMotion])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
    />
  )
}

// Static glowing circle shown while the lazy 3D scene chunk loads.
function HeroCanvasFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div
        className="flex h-56 w-56 flex-col items-center justify-center rounded-full border border-border sm:h-64 sm:w-64"
        style={{
          background:
            'radial-gradient(circle at 35% 30%, var(--accent-2) 0%, var(--bg-soft) 72%)',
          boxShadow: '0 0 60px var(--glow)',
        }}
      >
        <span className="font-heading text-6xl font-bold text-accent">{'</>'}</span>
        <span className="mt-1 font-body text-xs tracking-[0.2em] text-accent">
          FULL STACK
        </span>
      </div>
    </div>
  )
}

function Hero() {
  // Respect the user's reduced-motion system preference by disabling animations when enabled.
  const shouldReduceMotion = useReducedMotion()
  const typedText = useTypewriter(TYPED_PHRASES, !shouldReduceMotion)

  // One gentle fade-in + slide-up per element in the left column (short stagger, runs once).
  const getRevealProps = (step) =>
    shouldReduceMotion
      ? {}
      : {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: {
          duration: 0.6,
          delay: step * 0.1,
          ease: 'easeOut',
        },
      }

  // Social link definitions pulled from src/data/profile.js.
  const socialLinks = [
    {
      label: 'GitHub',
      href: profile.github,
      icon: FaGithub,
      external: true,
    },
    {
      label: 'LinkedIn',
      href: profile.linkedin,
      icon: FaLinkedinIn,
      external: true,
    },
    {
      label: 'Email',
      href: `mailto:${profile.email}`,
      icon: MdEmail,
      external: false,
    },
  ]

  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-x-clip px-6 pt-28 pb-10 sm:pt-32"
    >
      {/* Background: soft gradient washes, a drifting particle network and two slowly moving glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute inset-0"
          style={{
            background: [
              'radial-gradient(60% 50% at 85% 30%, rgba(56, 189, 248, 0.14) 0%, transparent 70%)',
              'radial-gradient(45% 40% at 5% 0%, rgba(129, 140, 248, 0.12) 0%, transparent 70%)',
            ].join(', '),
          }}
        />
        <ParticleField reducedMotion={Boolean(shouldReduceMotion)} />
        <motion.div
          animate={shouldReduceMotion ? undefined : { x: [0, 70, 0], y: [0, 40, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-28 -left-20 h-[380px] w-[380px] rounded-full bg-sky-500/10 blur-[110px]"
        />
        <motion.div
          animate={shouldReduceMotion ? undefined : { x: [0, -60, 0], y: [0, 50, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/3 -right-20 h-[420px] w-[420px] rounded-full bg-indigo-500/10 blur-[120px]"
        />
      </div>

      {/* Two-column layout on desktop; stacks vertically on mobile with text first */}
      <div className="relative mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)] lg:gap-8 xl:grid-cols-[minmax(0,1fr)_590px]">
        {/* Left column: status, name, role, summary, CTAs, social links */}
        <div className="relative z-10 flex flex-col items-start">
          {/* 1. Availability + degree pills */}
          <motion.div
            {...getRevealProps(0)}
            className="mb-7 flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 font-body text-xs text-text sm:text-sm">
              <span className="relative flex h-2 w-2">
                <span
                  className={`absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 ${shouldReduceMotion ? '' : 'animate-ping'
                    }`}
                />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {profile.location} · Open to opportunities
            </span>

          </motion.div>

          {/* 2. Primary heading (only H1 on the page), plain and confident */}
          <motion.h1
            {...getRevealProps(1)}
            className="whitespace-nowrap font-heading text-[clamp(2.5rem,6.5vw,6rem)] leading-[1.05] font-bold tracking-tight"
          >
            <motion.span
              initial={
                shouldReduceMotion ? false : { clipPath: 'inset(0 100% 0 0)' }
              }
              animate={
                shouldReduceMotion
                  ? undefined
                  : {
                    clipPath: 'inset(0 0% 0 0)',
                    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                  }
              }
              transition={{
                clipPath: { duration: 1, delay: 0.25, ease: 'easeOut' },
                backgroundPosition: { duration: 10, repeat: Infinity, ease: 'linear' },
              }}
              className="inline-block"
              style={{
                backgroundImage:
                  'linear-gradient(100deg, #f8fafc 0%, #38bdf8 45%, #818cf8 75%, #f8fafc 100%)',
                backgroundSize: '200% 100%',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
              }}
            >
              {profile.name}
            </motion.span>
          </motion.h1>

          {/* 3. Role subtitle */}
          <motion.p
            {...getRevealProps(2)}
            className="mt-3 font-heading text-[clamp(1.625rem,3.2vw,2.25rem)] leading-tight italic text-white"
          >
            {profile.title}
          </motion.p>

          {/* 4. Short intro paragraph */}
          <motion.div {...getRevealProps(3)} className="mt-6 max-w-[540px]">
            <p
              className="min-h-[2rem] font-body text-lg font-medium text-text sm:text-xl"
              aria-label={`I build ${TYPED_PHRASES[0]}`}
            >
              <span aria-hidden="true">
                I build <span className="text-accent">{typedText}</span>
                {!shouldReduceMotion && (
                  <span className="ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-[3px] animate-pulse bg-accent" />
                )}
              </span>
            </p>
            <p className="mt-3 font-body text-base leading-relaxed text-muted sm:text-lg">
              Specializing in Node.js, Express.js, React, MongoDB, and MySQL
              with a strong foundation in Data Structures &amp; Algorithms in Python.
            </p>
          </motion.div>

          {/* 5. Primary action buttons */}
          <motion.div
            {...getRevealProps(4)}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-accent px-7 py-3 font-body text-sm font-semibold text-bg transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_var(--glow)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:text-[15px]"
            >
              {!shouldReduceMotion && (
                <motion.span
                  aria-hidden="true"
                  initial={{ x: '-150%' }}
                  animate={{ x: '350%' }}
                  transition={{
                    duration: 1.2,
                    repeat: Infinity,
                    repeatDelay: 3.5,
                    ease: 'easeInOut',
                  }}
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-white/30"
                />
              )}
              <span className="relative">View Projects</span>
              <FiArrowRight
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </a>

            <a
              href="/resume.pdf"
              download="Prerana_Bhoi_Resume.pdf"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card/40 px-7 py-3 font-body text-sm font-semibold text-text transition-colors duration-200 hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:text-[15px]"
            >
              <FiDownload aria-hidden="true" />
              Download Resume
            </a>
          </motion.div>

          {/* 6. Social icon buttons */}
          <motion.div
            {...getRevealProps(5)}
            className="mt-9 flex items-center gap-3"
          >
            {socialLinks.map((item) => {
              const Icon = item.icon

              return (
                <motion.a
                  key={item.label}
                  href={item.href}
                  aria-label={item.label}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  whileHover={
                    shouldReduceMotion
                      ? undefined
                      : { y: -4, boxShadow: '0 8px 24px var(--glow)' }
                  }
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card/40 text-muted transition-colors duration-200 hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                >
                  <Icon size={18} aria-hidden="true" />
                </motion.a>
              )
            })}
          </motion.div>
        </div>

        {/* Right column: lazy-loaded 3D scene with one soft pulsing glow behind it */}
        <div className="relative flex w-full items-center justify-center">
          <motion.div
            aria-hidden="true"
            animate={
              shouldReduceMotion ? undefined : { opacity: [0.6, 0.9, 0.6] }
            }
            transition={
              shouldReduceMotion
                ? undefined
                : { duration: 7, repeat: Infinity, ease: 'easeInOut' }
            }
            style={{
              background:
                'radial-gradient(circle, var(--glow) 0%, transparent 70%)',
            }}
            className="pointer-events-none absolute inset-0 m-auto h-[300px] w-[300px] rounded-full blur-3xl sm:h-[380px] sm:w-[380px] lg:h-[460px] lg:w-[460px]"
          />

          {/* Thin dashed ring that slowly rotates around the scene */}
          <motion.div
            aria-hidden="true"
            animate={shouldReduceMotion ? undefined : { rotate: 360 }}
            transition={
              shouldReduceMotion
                ? undefined
                : { duration: 45, repeat: Infinity, ease: 'linear' }
            }
            className="pointer-events-none absolute inset-0 m-auto hidden h-[340px] w-[340px] rounded-full border border-dashed border-accent/25 sm:block lg:h-[430px] lg:w-[430px]"
          />

          {/* 3D canvas container (~590x620 on desktop, ~380px tall on mobile) */}
          <div
            id="hero-3d"
            className="relative z-10 h-[380px] w-full max-w-[590px] lg:h-[540px] xl:h-[620px] xl:w-[590px]"
          >
            <Suspense fallback={<HeroCanvasFallback />}>
              <SceneCanvas reducedMotion={Boolean(shouldReduceMotion)} />
            </Suspense>
          </div>
        </div>
      </div>

      {/* 7. Bottom-left scroll indicator */}
      <div className="relative mx-auto mt-10 w-full max-w-7xl lg:mt-6">
        <a
          href="#about"
          className="inline-flex items-center gap-3 rounded-sm font-body text-xs tracking-wide text-muted transition-colors duration-200 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:text-sm"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-5 justify-center rounded-full border border-accent/60 pt-1.5"
          >
            <motion.span
              animate={
                shouldReduceMotion ? undefined : { y: [0, 10, 0], opacity: [1, 0.2, 1] }
              }
              transition={
                shouldReduceMotion
                  ? undefined
                  : { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }
              }
              className="h-1.5 w-1 rounded-full bg-accent"
            />
          </span>
          <span>Scroll to explore</span>
          <FiArrowDown aria-hidden="true" size={16} />
        </a>
      </div>
    </section>
  )
}

export default Hero