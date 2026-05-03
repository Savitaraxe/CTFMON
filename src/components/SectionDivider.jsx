import { motion } from 'framer-motion'

export default function SectionDivider({ num, label, sub, id, tone = 'main' }) {
  if (tone === 'sub') {
    return (
      <motion.div
        id={id}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.5 }}
        className="py-10 md:py-14 scroll-mt-24"
      >
        <div className="flex items-baseline gap-4 mb-2">
          <span className="font-mono text-xs text-cyan tracking-[0.4em]">
            {num ? `${num} · ` : ''}{label}
          </span>
          <div className="h-px bg-cyan/30 flex-1" />
        </div>
        {sub && (
          <p className="text-muted mt-3 max-w-2xl text-sm md:text-base">{sub}</p>
        )}
      </motion.div>
    )
  }

  return (
    <motion.div
      id={id}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.5 }}
      className="py-16 md:py-24 scroll-mt-24"
    >
      <div className="flex items-baseline gap-6 mb-3">
        <span className="font-display text-5xl md:text-7xl font-bold text-acid leading-none">
          {num}
        </span>
        <div className="h-px bg-acid/30 flex-1" />
      </div>
      <h2 className="font-display font-bold text-3xl md:text-5xl tracking-tight mt-4">
        {label}
      </h2>
      {sub && (
        <p className="text-muted mt-2 max-w-2xl text-sm md:text-base">{sub}</p>
      )}
    </motion.div>
  )
}
