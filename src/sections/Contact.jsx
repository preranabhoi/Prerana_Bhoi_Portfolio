import { useState } from 'react'
import { motion } from 'motion/react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { FiArrowUpRight, FiCheck, FiMail, FiMapPin, FiPhone } from 'react-icons/fi'
import { profile } from '../data/profile'

const inView = { once: true, amount: 0.3 }

const inputClass =
  'w-full rounded-xl border border-border bg-bg/80 px-4 py-3.5 text-text placeholder:text-muted/50 outline-none transition focus:border-accent focus:shadow-[0_0_0_3px_var(--glow)]'

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  // Opens user's mail client pre-filled and shows confirmation feedback
  const onSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name}`)
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`,
    )
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
    setForm({ name: '', email: '', message: '' })
    setTimeout(() => setSent(false), 3000)
  }

  // Each field fades up one after another
  const fieldAnim = (i) => ({
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: inView,
    transition: { duration: 0.5, delay: 0.3 + i * 0.1 },
  })

  return (
    <section id="contact" className="overflow-x-clip px-6 py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        {/* Left: heading + direct contact details */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={inView}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.25em] text-accent-2">
            05 / Contact
          </p>
          <h2 className="font-heading text-6xl font-bold leading-[1.05] text-text md:text-7xl">
            Get in <em className="font-normal text-accent-2">touch</em>
          </h2>
          <p className="mt-5 max-w-md text-lg text-muted">
            Open to full-stack opportunities, internships, and collaborative projects.
          </p>

          <div className="mt-8 space-y-4 text-sm text-text/90">
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-3 text-muted transition-colors hover:text-text"
            >
              <FiMail className="shrink-0 text-accent" size={17} />
              <span>{profile.email}</span>
            </a>
            <a
              href={`tel:${profile.phone.replace(/\s+/g, '')}`}
              className="flex items-center gap-3 text-muted transition-colors hover:text-text"
            >
              <FiPhone className="shrink-0 text-accent" size={17} />
              <span>{profile.phone}</span>
            </a>
            <div className="flex items-center gap-3 text-muted">
              <FiMapPin className="shrink-0 text-accent" size={17} />
              <span>{profile.location}</span>
            </div>
          </div>

          <div className="mt-7 flex items-center gap-3">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-muted transition hover:border-accent hover:text-accent"
            >
              <FaGithub size={17} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-muted transition hover:border-accent hover:text-accent"
            >
              <FaLinkedinIn size={17} />
            </a>
          </div>
        </motion.div>

        {/* Right: form card slides in from the right */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={inView}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.15 }}
          className="relative"
        >
          {/* soft accent glow behind the card, slowly pulsing */}
          <motion.div
            animate={{ opacity: [0.3, 0.65, 0.3] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-accent/15 blur-3xl"
          />

          <div className="relative rounded-3xl bg-gradient-to-br from-accent/40 via-border to-accent-2/35 p-px">
            <form onSubmit={onSubmit} className="space-y-5 rounded-3xl bg-bg-soft p-8 md:p-10">
              <motion.label {...fieldAnim(0)} className="block">
                <span className="mb-2 block text-sm text-muted">Your name</span>
                <input
                  required
                  name="name"
                  value={form.name}
                  onChange={onChange}
                  placeholder="Your name"
                  className={inputClass}
                />
              </motion.label>

              <motion.label {...fieldAnim(1)} className="block">
                <span className="mb-2 block text-sm text-muted">Your email</span>
                <input
                  required
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={onChange}
                  placeholder="Your email"
                  className={inputClass}
                />
              </motion.label>

              <motion.label {...fieldAnim(2)} className="block">
                <span className="mb-2 block text-sm text-muted">Message</span>
                <textarea
                  required
                  rows={5}
                  name="message"
                  value={form.message}
                  onChange={onChange}
                  placeholder="Write your message"
                  className={`${inputClass} resize-none`}
                />
              </motion.label>

              <motion.button
                {...fieldAnim(3)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-4 font-semibold text-bg transition-shadow hover:shadow-[0_8px_30px_var(--glow)]"
              >
                {sent ? (
                  <>
                    <FiCheck /> Message ready in mail app!
                  </>
                ) : (
                  <>
                    Send message <FiArrowUpRight />
                  </>
                )}
              </motion.button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact
