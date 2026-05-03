import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

/**
 * Click a technical term to reveal a small side-card explanation.
 * Use sparingly, only for terms that have to stay technical.
 */
export default function TermPop({ term, children }) {
  const [open, setOpen] = useState(false)
  return (
    <span className="relative inline-block">
      <button
        onClick={() => setOpen(!open)}
        className="inline-flex items-baseline gap-1 px-1.5 py-0.5 border-b border-dashed border-cyan/60 text-cyan hover:bg-cyan/10 transition font-mono text-[0.95em]"
      >
        {term}
        <span className="text-[0.7em] opacity-60">?</span>
      </button>
      <AnimatePresence>
        {open && (
          <>
            {/* backdrop to dismiss */}
            <span
              className="fixed inset-0 z-30"
              onClick={() => setOpen(false)}
            />
            <motion.span
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.15 }}
              className="absolute z-40 left-0 top-full mt-2 w-[280px] bg-bg border-2 border-cyan p-3 text-xs text-ink/90 leading-relaxed font-sans normal-case tracking-normal block"
              style={{ display: 'block' }}
            >
              <span className="block text-[10px] text-cyan tracking-widest mb-1">
                {term.toUpperCase()}
              </span>
              <span className="block">{children}</span>
            </motion.span>
          </>
        )}
      </AnimatePresence>
    </span>
  )
}
