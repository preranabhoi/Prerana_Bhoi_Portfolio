import { motion } from 'motion/react'

function SectionHeading({ label, title, accent }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="mb-14"
        >
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-accent">
                {label}
            </p>
            <h2 className="font-heading text-4xl font-bold text-text md:text-5xl">
                {title} <em className="font-normal text-accent">{accent}</em>
            </h2>
        </motion.div>
    )
}

export default SectionHeading