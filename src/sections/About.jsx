import { motion, useReducedMotion } from 'motion/react'
import { FiBookOpen, FiCode } from 'react-icons/fi'
import { profile, workflowSteps } from '../data/profile'

// About section featuring a developer.js code card, bio, numbered workflow, and info cards.
function About() {
  // Respect the user's reduced-motion preference by disabling scroll reveal animations.
  const shouldReduceMotion = useReducedMotion()

  // Builds scroll-triggered fade + slide-up props, skipped when reduced motion is enabled.
  const getRevealProps = (delay = 0) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.2 },
          transition: { duration: 0.55, delay, ease: 'easeOut' },
        }

  // Summary info cards displayed below the main columns, sourced from profile.js.
  const infoCards = [
    {
      label: 'Education',
      value: profile.education,
      icon: FiBookOpen,
    },
    {
      label: 'Focus',
      value: profile.focus,
      icon: FiCode,
    },
  ]

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="w-full px-6 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-[1100px]">
        {/* Section eyebrow and italic-accent heading */}
        <motion.div {...getRevealProps(0)} className="mb-14">
          <p className="mb-3 font-body text-xs font-medium tracking-[0.2em] text-accent uppercase sm:text-sm">
            01 / About me
          </p>
          <h2
            id="about-heading"
            className="font-heading text-4xl leading-tight font-bold text-text sm:text-5xl"
          >
            Get to know <em className="italic text-accent">me</em>
          </h2>
        </motion.div>

        {/* Two-column main area on desktop, stacked on mobile */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left column: syntax-highlighted developer.js code editor card */}
          <motion.div {...getRevealProps(0.08)} className="min-w-0">
            <div
              role="region"
              aria-label="Developer profile represented as a JavaScript object"
              className="overflow-hidden rounded-2xl border border-accent/25 bg-[color-mix(in_srgb,var(--bg-soft)_72%,var(--bg))] shadow-[0_0_45px_var(--glow)]"
            >
              {/* Editor window chrome with subtle macOS dots and filename */}
              <div className="flex items-center gap-2 border-b border-border bg-bg/60 px-5 py-3.5">
                <span
                  aria-hidden="true"
                  className="h-3 w-3 rounded-full bg-[#f87171]/80"
                />
                <span
                  aria-hidden="true"
                  className="h-3 w-3 rounded-full bg-[#fbbf24]/80"
                />
                <span
                  aria-hidden="true"
                  className="h-3 w-3 rounded-full bg-[#4ade80]/80"
                />
                <span className="ml-2 font-mono text-xs text-muted">
                  developer.js
                </span>
              </div>

              {/* Scrollable syntax-highlighted code block generated from profile.js */}
              <pre className="overflow-x-auto p-6 font-mono text-[13px] leading-[1.85] text-muted sm:text-[14px]">
                <code>
                  <span className="text-accent-2">const</span>{' '}
                  <span className="text-text font-semibold">developer</span> = {'{\n'}
                  {'  '}
                  <span className="text-accent">name</span>:{' '}
                  <span className="text-emerald-300">
                    &quot;{profile.name}&quot;
                  </span>
                  {',\n'}
                  {'  '}
                  <span className="text-accent">role</span>:{' '}
                  <span className="text-emerald-300">
                    &quot;{profile.title}&quot;
                  </span>
                  {',\n'}
                  {'  '}
                  <span className="text-accent">location</span>:{' '}
                  <span className="text-emerald-300">
                    &quot;{profile.location}&quot;
                  </span>
                  {',\n'}
                  {'  '}
                  <span className="text-accent">education</span>:{' '}
                  <span className="text-emerald-300">
                    &quot;{profile.education}&quot;
                  </span>
                  {',\n'}
                  {'  '}
                  <span className="text-accent">stack</span>: [
                  {profile.stack.map((item, index) => (
                    <span key={item}>
                      <span className="text-emerald-300">&quot;{item}&quot;</span>
                      {index < profile.stack.length - 1 ? ', ' : ''}
                    </span>
                  ))}
                  {'],\n'}
                  {'  '}
                  <span className="text-accent">focus</span>:{' '}
                  <span className="text-emerald-300">
                    &quot;{profile.focus}&quot;
                  </span>
                  {',\n'}
                  {'  '}
                  <span className="text-accent">openToWork</span>:{' '}
                  <span className="text-amber-300 font-semibold">
                    {String(profile.openToWork)}
                  </span>
                  {',\n'}
                  {'};'}
                </code>
              </pre>
            </div>
          </motion.div>

          {/* Right column: bio paragraph and "How I work" numbered list */}
          <motion.div {...getRevealProps(0.16)} className="min-w-0">
            <p className="font-body text-base leading-relaxed text-muted sm:text-lg">
              {profile.bio}
            </p>

            {/* Four-step engineering workflow sourced from profile.js */}
            <div className="mt-8">
              <h3 className="mb-4 font-body text-xs font-medium tracking-[0.2em] text-accent uppercase sm:text-sm">
                How I work
              </h3>

              <ol>
                {workflowSteps.map((step) => (
                  <li
                    key={step.number}
                    className="group flex gap-5 border-t border-border py-4 last:border-b"
                  >
                    <span className="w-10 shrink-0 font-heading text-2xl leading-none font-bold text-accent">
                      {step.number}
                    </span>
                    <div className="min-w-0">
                      <p className="font-body text-base font-bold text-text transition-colors duration-200 group-hover:text-accent motion-reduce:transition-none">
                        {step.title}
                      </p>
                      <p className="mt-1 font-body text-sm text-muted">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </motion.div>
        </div>

        {/* Bottom row: Education and Focus summary cards */}
        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {infoCards.map((item, index) => {
            const Icon = item.icon

            return (
              <motion.div
                key={item.label}
                {...getRevealProps(0.08 * (index + 1))}
                className="flex items-center gap-5 rounded-2xl border border-border bg-card p-6 backdrop-blur-md"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-accent-2/20 text-accent"
                >
                  <Icon size={20} />
                </span>
                <div className="min-w-0">
                  <p className="font-body text-xs font-medium tracking-[0.16em] text-accent uppercase">
                    {item.label}
                  </p>
                  <p className="mt-1 font-body text-base text-text">
                    {item.value}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default About
