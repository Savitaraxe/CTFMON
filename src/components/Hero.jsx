import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section className="pt-16 pb-12 relative">
      <div className="text-xs text-muted tracking-[0.4em] mb-6">
        RESEARCH LOG · 2026
      </div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="font-display font-bold leading-[0.9] tracking-tight max-w-5xl"
        style={{ fontSize: 'clamp(2.5rem, 7vw, 6rem)' }}
      >
        every keystroke
        <br/>
        you press goes
        <br/>
        <span className="glitch text-warn" data-text="through a process">
          through a process
        </span>
        <br/>
        <span className="text-acid">that doesn't need to.</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="mt-8 text-ink/80 max-w-2xl text-base md:text-lg leading-relaxed"
      >
        <span className="text-warn font-bold">CTFMON.EXE</span> is a 25-year-old leftover
        from <span className="text-cyan">Office XP</span>. It still runs in the background of
        every Windows PC, even ones that never type in Japanese, never use handwriting,
        never touch speech recognition.
      </motion.p>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        className="mt-4 text-muted max-w-2xl text-sm md:text-base"
      >
        Here's how to take it out of the loop without breaking your system.
      </motion.p>
    </section>
  )
}
