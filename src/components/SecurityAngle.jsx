import { motion } from 'framer-motion'
import { Shield, Cpu, Clock, Skull } from 'lucide-react'
import TermPop from './TermPop'

export default function SecurityAngle() {
  return (
    <section className="pb-20">
      <div className="mb-10 max-w-3xl">
        <h3 className="font-display font-bold text-2xl md:text-3xl tracking-tight mb-3">
          It's not just about saving CPU.
        </h3>
        <p className="text-muted text-sm md:text-base">
          Three other reasons people have wanted CTFMON out of the way for years.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-px bg-line">
        <Reason
          icon={<Shield className="w-6 h-6" />}
          tag="01 / SECURITY"
          title="A 20-year-old security hole"
          source="Tavis Ormandy · Google Project Zero · 2019"
          body={
            <>
              CTFMON used a private communication channel called {' '}
              <TermPop term="ALPC">
                A built-in Windows feature that lets programs talk to each other privately.
                It's normally locked down. CTFMON's version had no lock at all.
              </TermPop>
              {' '}with no access control. Any program, even sandboxed ones, could connect to it,
              fake its identity, and read or inject text into other windows. Including admin-level ones.
            </>
          }
          quote="It turns out it was possible to reach across sessions and violate NT security boundaries for nearly twenty years, and nobody noticed."
          quoteSource="Tavis Ormandy, Project Zero, 2019"
          severity="HIGH"
        />
        <Reason
          icon={<Skull className="w-6 h-6" />}
          tag="02 / IT'S OLD"
          title="Built for a world that no longer exists"
          source="Architectural / contextual"
          body="CTF was made in 2001 for Office XP. The job it was created to do is now done by newer parts of Windows. CTFMON is essentially a guard dog for a building that was demolished. The dog never left."
          severity="LEGACY"
        />
        <Reason
          icon={<Cpu className="w-6 h-6" />}
          tag="03 / OVERHEAD"
          title="It taxes every single keystroke"
          source="Measurable in Process Explorer"
          body="Each individual hit is tiny. But you press tens of thousands of keys per day. On older or lower-end hardware, the extra work CTFMON does is noticeable in apps that care about response time. Games, competitive typing, audio software."
          severity="MEASURABLE"
        />
      </div>
    </section>
  )
}

function Reason({ icon, tag, title, source, body, quote, quoteSource, severity }) {
  const sevColors = {
    HIGH: 'text-blood border-blood',
    LEGACY: 'text-warn border-warn',
    MEASURABLE: 'text-cyan border-cyan'
  }
  return (
    <motion.div
      whileHover={{ y: -2 }}
      className="bg-panel p-6 group relative"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="text-acid">{icon}</div>
        <div className={`text-[10px] tracking-widest border px-2 py-0.5 ${sevColors[severity]}`}>
          {severity}
        </div>
      </div>
      <div className="text-[10px] text-muted tracking-[0.3em] mb-2">{tag}</div>
      <h4 className="font-display font-bold text-xl mb-2 leading-tight">{title}</h4>
      <div className="text-[10px] text-muted mb-4">{source}</div>
      <div className="text-sm text-ink/85 leading-relaxed mb-4">{body}</div>
      {quote && (
        <div className="border-l-2 border-acid/40 pl-3 text-xs text-muted italic leading-relaxed">
          "{quote}"
          {quoteSource && (
            <div className="not-italic mt-2 text-[10px] text-muted/70">
              — {quoteSource}
            </div>
          )}
        </div>
      )}
    </motion.div>
  )
}
