import { motion, useReducedMotion } from 'motion/react'
import { FiCode, FiDatabase, FiLayers, FiMonitor, FiServer, FiTool } from 'react-icons/fi'
import { coreStack, skillGroups } from '../data/skills'

// Picks a header icon from the category title, falling back to a generic stack icon.
function getCategoryIcon(title) {
  const name = title.toLowerCase()
  if (name.includes('front')) return FiMonitor
  if (name.includes('back')) return FiServer
  if (name.includes('data')) return FiDatabase
  if (name.includes('tool') || name.includes('deploy')) return FiTool
  if (name.includes('language')) return FiCode
  return FiLayers
}

// Moves the card's inner light to the cursor by updating CSS variables (no React re-render).
function handlePointerMove(event) {
  const rect = event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`)
  event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`)
}

// Shared frosted-glass surface used by both panels.
const glassPanel =
  'rounded-3xl border border-white/10 bg-white/[0.04] shadow-[0_10px_40px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl'

// Skills section: a connected core-stack flow on top and a bento grid of glowing, categorised skill cards below.
function Skills() {
  // Respect the user's reduced-motion preference by disabling reveals and drifting lights.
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

  // Gradient that runs through the four core technology colours, used for the connecting line.
  const flowGradient = `linear-gradient(90deg, ${coreStack
    .map((tech) => tech.color)
    .join(', ')})`

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative w-full overflow-x-clip px-6 py-24 sm:py-28"
    >
      {/* Ambient lights behind the glass so the blur has colour to pick up */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <motion.div
          animate={shouldReduceMotion ? undefined : { x: [0, 60, 0], y: [0, 40, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-10 -left-24 h-[380px] w-[380px] rounded-full bg-sky-500/10 blur-[120px]"
        />
        <motion.div
          animate={shouldReduceMotion ? undefined : { x: [0, -50, 0], y: [0, 50, 0] }}
          transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/2 -right-24 h-[420px] w-[420px] rounded-full bg-indigo-500/10 blur-[130px]"
        />
      </div>

      <div className="relative mx-auto max-w-[1100px]">
        {/* Section eyebrow and italic-accent heading */}
        <motion.div {...getRevealProps(0)} className="mb-14">
          <p className="mb-3 font-body text-xs font-medium tracking-[0.2em] text-accent uppercase sm:text-sm">
            02 / Skills
          </p>
          <h2
            id="skills-heading"
            className="font-heading text-4xl leading-tight font-bold text-text sm:text-5xl"
          >
            What I <em className="italic text-accent">work with</em>
          </h2>
        </motion.div>

        {/* Core stack: four glowing nodes joined by a line with a light travelling along it */}
        <motion.div
          {...getRevealProps(0.05)}
          className={`${glassPanel} px-6 py-10 sm:px-10`}
        >
          <p className="mb-10 text-center font-body text-sm text-muted sm:text-base">
            The MERN stack I build with, from database to interface
          </p>

          <ol className="relative grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
            {/* Connecting line (tablet and up) */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-[12.5%] top-8 hidden h-px opacity-50 md:block"
              style={{ background: flowGradient }}
            />
            {!shouldReduceMotion && (
              <motion.span
                aria-hidden="true"
                animate={{ left: ['12.5%', '87.5%'] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', repeatType: 'reverse' }}
                className="pointer-events-none absolute top-8 hidden h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white md:block"
                style={{ boxShadow: '0 0 14px 4px var(--glow)' }}
              />
            )}

            {coreStack.map((tech) => (
              <li
                key={tech.name}
                className="group relative flex flex-col items-center text-center"
              >
                <span
                  aria-hidden="true"
                  className="relative flex h-16 w-16 items-center justify-center rounded-full border font-heading text-3xl leading-none font-bold transition-all duration-300 group-hover:-translate-y-1 group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 motion-reduce:group-hover:scale-100"
                  style={{
                    color: tech.color,
                    background: `color-mix(in srgb, ${tech.color} 14%, #080c14)`,
                    borderColor: `color-mix(in srgb, ${tech.color} 45%, transparent)`,
                    boxShadow: `0 0 28px -6px ${tech.color}, inset 0 1px 0 rgba(255,255,255,0.16)`,
                    textShadow: `0 0 14px ${tech.color}`,
                  }}
                >
                  {tech.letter}
                </span>
                <h3 className="mt-4 font-body text-base font-bold text-text sm:text-lg">
                  {tech.name}
                </h3>
                <p className="mt-1 font-body text-xs text-muted sm:text-sm">
                  {tech.role}
                </p>
              </li>
            ))}
          </ol>
        </motion.div>

        {/* Bento grid: one glass card per category with an icon header and a tidy list of skills */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => {
            const CategoryIcon = getCategoryIcon(group.title)

            return (
              <motion.article
                key={group.title}
                {...getRevealProps(0.08 + index * 0.07)}
                onPointerMove={handlePointerMove}
                className={`${glassPanel} group relative overflow-hidden p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${group.fullWidth ? 'md:col-span-2 lg:col-span-3' : ''
                  }`}
              >
                {/* Soft accent light in the corner, brighter on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-16 -right-16 h-44 w-44 rounded-full bg-accent/15 blur-3xl transition-opacity duration-300 group-hover:opacity-100 opacity-60"
                />
                {/* Light that follows the cursor inside the card */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      'radial-gradient(300px circle at var(--mx, 50%) var(--my, 50%), color-mix(in srgb, var(--accent-2) 22%, transparent), transparent 70%)',
                  }}
                />

                <div className="relative">
                  {/* Card header: glowing category icon, name, and skill count */}
                  <div className="mb-5 flex items-center gap-4 border-b border-white/10 pb-4">
                    <span
                      aria-hidden="true"
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/30 bg-accent-2/15 text-accent transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                      style={{
                        boxShadow:
                          '0 0 22px -4px var(--glow), inset 0 1px 0 rgba(255,255,255,0.18)',
                      }}
                    >
                      <CategoryIcon size={20} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-heading text-xl font-bold text-text">
                        {group.title}
                      </h3>
                      <p className="font-body text-xs text-muted">
                        {group.items.length} skills
                      </p>
                    </div>
                  </div>

                  {/* Skill list: single column in regular cards, multi-column in the full-width card */}
                  <ul
                    aria-label={`${group.title} skills`}
                    className={`grid gap-x-8 gap-y-1 ${group.fullWidth
                      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
                      : 'grid-cols-1'
                      }`}
                  >
                    {group.items.map((skill, rowIndex) => {
                      const Icon = skill.icon

                      return (
                        <motion.li
                          key={skill.name}
                          {...(shouldReduceMotion
                            ? {}
                            : {
                              initial: { opacity: 0, x: -10 },
                              whileInView: { opacity: 1, x: 0 },
                              viewport: { once: true, amount: 0.5 },
                              transition: {
                                duration: 0.35,
                                delay: 0.2 + rowIndex * 0.05,
                                ease: 'easeOut',
                              },
                            })}
                          style={{ '--tile': skill.color }}
                          className="group/row flex items-center gap-3 rounded-lg px-2 py-2.5 transition-colors duration-200 hover:bg-white/[0.06]"
                        >
                          <span
                            aria-hidden="true"
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-black/20 transition-[border-color,box-shadow] duration-200 group-hover/row:[border-color:var(--tile)] group-hover/row:shadow-[0_0_16px_-4px_var(--tile)]"
                          >
                            <Icon
                              size={18}
                              color={skill.color}
                              className="transition-[filter] duration-200 group-hover/row:[filter:drop-shadow(0_0_6px_var(--tile))]"
                            />
                          </span>
                          <span className="font-body text-sm text-text">
                            {skill.name}
                          </span>
                        </motion.li>
                      )
                    })}
                  </ul>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Skills