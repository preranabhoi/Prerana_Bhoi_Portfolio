import { motion } from 'motion/react'
import { FiCheck } from 'react-icons/fi'
import SectionHeading from '../components/SectionHeading'
import { experience } from '../data/experience'

const ease = [0.22, 1, 0.36, 1]
const inView = { once: true, amount: 0.25 }

function DateBlock({ item, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={inView}
      transition={{ duration: 0.6, ease }}
      className={className}
    >
      <p className="font-semibold text-text">{item.period}</p>
      <p className="mt-1 text-sm text-muted">{item.meta}</p>
      {item.current && (
        <span className="mt-3 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-sm text-text">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          {item.badge || 'Currently here'}
        </span>
      )}
    </motion.div>
  )
}

function TimelineItem({ item, isLast }) {
  return (
    <div className="grid grid-cols-[28px_1fr] gap-x-4 md:grid-cols-[220px_40px_1fr] md:gap-x-0">
      {/* date (desktop) */}
      <DateBlock item={item} className="hidden pt-1 text-right md:block" />

      {/* dot + line to the next dot */}
      <div className="relative flex justify-center">
        <motion.span
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={inView}
          transition={{ duration: 0.9, ease, delay: 0.3 }}
          style={{ originY: 0 }}
          className={`absolute top-6 w-px bg-gradient-to-b from-accent-2 ${isLast ? 'h-28 to-transparent' : '-bottom-2 to-accent-2/40'
            }`}
        />
        <motion.span
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={inView}
          transition={{ type: 'spring', stiffness: 300, damping: 15, delay: 0.1 }}
          className={`relative z-10 mt-2 h-4 w-4 rounded-full border-2 ${item.current
              ? 'border-accent bg-accent shadow-[0_0_18px_var(--glow)]'
              : 'border-accent-2 bg-bg'
            }`}
        >
          {item.current && (
            <span className="absolute inset-0 animate-ping rounded-full bg-accent/60" />
          )}
        </motion.span>
      </div>

      {/* card */}
      <div className={isLast ? '' : 'pb-16'}>
        <DateBlock item={item} className="mb-3 md:hidden" />
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          whileHover={{ y: -4, transition: { duration: 0.25 } }}
          viewport={inView}
          transition={{ duration: 0.7, ease, delay: 0.15 }}
          className={`rounded-2xl border p-6 md:p-7 ${item.current
              ? 'border-accent-2/50 bg-card shadow-[0_20px_60px_-15px_var(--glow)]'
              : 'border-border bg-card/50'
            }`}
        >
          <h3 className="font-heading text-2xl font-bold text-text">{item.title}</h3>
          <p className="mt-1 text-[15px] text-accent">{item.subtitle}</p>

          {item.points.length > 0 && (
            <ul className="mt-5 space-y-2.5">
              {item.points.map((p, i) => (
                <motion.li
                  key={p}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={inView}
                  transition={{ duration: 0.4, delay: 0.35 + i * 0.08 }}
                  className="flex items-start gap-3 text-[15px] text-text/90"
                >
                  <FiCheck className="mt-1 shrink-0 text-accent" />
                  {p}
                </motion.li>
              ))}
            </ul>
          )}

          {item.tech.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {item.tech.map((t, i) => (
                <motion.span
                  key={t}
                  initial={{ opacity: 0, scale: 0.85 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={inView}
                  transition={{ duration: 0.3, delay: 0.7 + i * 0.05 }}
                  className="rounded-full border border-border px-3 py-1 text-sm text-accent"
                >
                  {t}
                </motion.span>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}

function Experience() {
  return (
    <section id="experience" className="overflow-x-clip px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading label="04 / Education & Achievements" title="Education &" accent="achievements" />
        <div>
          {experience.map((item, i) => (
            <TimelineItem key={item.id} item={item} isLast={i === experience.length - 1} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience