import { motion } from 'motion/react'
import { FiArrowUpRight, FiCheck, FiExternalLink, FiGithub } from 'react-icons/fi'
import SectionHeading from '../components/SectionHeading'
import { projects, moreProjects } from '../data/projects'

const reveal = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.6, ease: 'easeOut' },
}

// Slides in from the left (from = -1) or from the right (from = 1)
const slide = (from, delay = 0) => ({
  initial: { opacity: 0, x: from * 60 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.7, ease: 'easeOut', delay },
})

const hostOf = (url) => url.replace(/^https?:\/\//, '').replace(/\/$/, '')

function Tags({ items }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((t) => (
        <span
          key={t}
          className="rounded-full border border-border bg-white/[0.03] px-3 py-1 text-xs font-medium tracking-wide text-accent-2 sm:text-sm"
        >
          {t}
        </span>
      ))}
    </div>
  )
}

function Buttons({ live, github, liveLabel = 'Live demo' }) {
  return (
    <div className="flex flex-wrap gap-3 pt-1">
      <a
        href={live}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-bg transition hover:-translate-y-0.5 hover:shadow-[0_8px_24px_var(--glow)]"
      >
        {liveLabel} <FiArrowUpRight />
      </a>
      {github && (
        <a
          href={github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-text/30 px-5 py-2.5 text-sm font-semibold text-text transition hover:-translate-y-0.5 hover:border-accent"
        >
          <FiGithub /> GitHub
        </a>
      )}
    </div>
  )
}

function BrowserFrame({ project }) {
  const { live, image, title, category, tagline, tech } = project

  return (
    <a
      href={live}
      target="_blank"
      rel="noreferrer"
      aria-label={`Open ${title} live deployment`}
      className="group block overflow-hidden rounded-2xl border border-border bg-[#0c0c0c] shadow-[0_20px_70px_-15px_rgba(255,255,255,0.08)] transition duration-300 hover:-translate-y-1 hover:border-white/30"
    >
      <div className="flex items-center gap-2 border-b border-white/10 bg-[#0d1320] px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#f87171]/75" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#fbbf24]/75" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#4ade80]/75" />
        <div className="ml-3 flex flex-1 items-center justify-between gap-2 truncate rounded-md border border-white/10 bg-black/40 px-3 py-1 font-mono text-xs text-muted">
          <span className="truncate">{hostOf(live)}</span>
          <FiExternalLink className="shrink-0 text-accent/70 transition-colors group-hover:text-accent" />
        </div>
      </div>

      {image ? (
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="block aspect-[16/10] w-full object-cover object-top transition duration-500 group-hover:scale-[1.02]"
        />
      ) : (
        <div
          className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden p-6 sm:p-8"
          style={{
            backgroundImage:
              'radial-gradient(circle at 85% 15%, rgba(56, 189, 248, 0.16) 0%, transparent 55%), radial-gradient(circle at 15% 85%, rgba(129, 140, 248, 0.12) 0%, transparent 50%), linear-gradient(to right, rgba(148, 163, 184, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.04) 1px, transparent 1px)',
            backgroundSize: '100% 100%, 100% 100%, 28px 28px, 28px 28px',
          }}
        >
          <div className="flex items-center justify-between">
            <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
              {category || 'Full Stack App'}
            </span>
            <span className="font-mono text-xs text-muted transition-colors group-hover:text-accent">
              LIVE ↗
            </span>
          </div>

          <div className="my-auto py-4">
            <h4 className="font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {title}
            </h4>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
              {tagline}
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {tech.slice(0, 4).map((item) => (
              <span
                key={item}
                className="rounded-md border border-white/10 bg-black/60 px-2.5 py-1 font-mono text-[11px] text-white/70"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      )}
    </a>
  )
}

function FeaturedProject({ project, index }) {
  const reversed = index % 2 === 1
  const num = String(index + 1).padStart(2, '0')
  // Image comes from its own side, text comes from the opposite side
  const imageFrom = reversed ? 1 : -1

  return (
    <article className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <motion.div {...slide(imageFrom)} className={reversed ? 'lg:order-2' : ''}>
        <BrowserFrame project={project} />
      </motion.div>

      <motion.div
        {...slide(-imageFrom, 0.15)}
        className={`flex flex-col gap-4 ${reversed ? 'lg:order-1' : ''}`}
      >
        <div className="flex items-center gap-3">
          <span className="outline-num font-heading text-4xl leading-none">{num}</span>
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-accent-2">
            {index === 0 ? 'Featured project' : `Project ${num}`}
          </span>
        </div>

        <h3 className="font-heading text-3xl font-bold text-text">{project.title}</h3>
        <p className="text-muted">{project.tagline}</p>

        <ul className="space-y-2">
          {project.points.map((p) => (
            <li key={p} className="flex items-start gap-3 text-[15px] text-text/90">
              <FiCheck className="mt-1 shrink-0 text-accent" />
              {p}
            </li>
          ))}
        </ul>

        <Tags items={project.tech} />
        <Buttons live={project.live} github={project.github} />
      </motion.div>
    </article>
  )
}

function MoreCard({ project, from, delay }) {
  // from: -1 = left, 1 = right, 0 = up
  const anim = from === 0 ? { ...reveal, transition: { ...reveal.transition, delay } } : slide(from, delay)

  return (
    <motion.article
      {...anim}
      className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition hover:-translate-y-1 hover:shadow-[0_20px_50px_-10px_var(--glow)]"
    >
      {project.image && (
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="h-[185px] w-full object-cover object-top grayscale"
        />
      )}
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h4 className="font-heading text-xl font-bold text-text">{project.title}</h4>
        <p className="text-sm text-muted">{project.description}</p>
        <Tags items={project.tech} />
        <div className="mt-auto pt-2">
          <Buttons live={project.live} github={project.github} liveLabel="Live" />
        </div>
      </div>
    </motion.article>
  )
}

function Projects() {
  return (
    <section id="projects" className="overflow-x-clip px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading label="03 / Projects" title="Things I've" accent="built" />

        <div className="space-y-24">
          {projects.map((p, i) => (
            <FeaturedProject key={p.id} project={p} index={i} />
          ))}
        </div>

        {moreProjects.length > 0 && (
          <>
            <div className="mb-8 mt-24 flex items-center gap-4">
              <h3 className="font-heading text-2xl font-bold text-accent">More projects</h3>
              <div className="h-px flex-1 bg-border" />
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {moreProjects.map((p, i) => (
                <MoreCard
                  key={p.id}
                  project={p}
                  from={[-1, 0, 1][i % 3]}
                  delay={i * 0.1}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  )
}

export default Projects
