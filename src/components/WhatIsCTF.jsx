import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const TERMS = [
  {
    id: 'ctf',
    short: 'CTF',
    long: 'Collaborative Translation Framework',
    role: 'The old framework',
    year: '2001',
    one: 'Microsoft built CTF for Office XP so apps could accept text from typing, handwriting, or speech without writing custom code for each method.',
    two: 'Replaced by TSF (Text Services Framework) starting in Windows Vista. Modern apps target TSF directly. CTF still exists for backward compatibility, but nothing modern needs it.',
    replaced: 'TSF (built into Windows since 2007)',
    color: 'cyan'
  },
  {
    id: 'tsf',
    short: 'TSF',
    long: 'Text Services Framework',
    role: 'The newer framework',
    year: '2005+',
    one: 'TSF is the upgrade to CTF. Modern Windows uses it for all text input handling. UWP apps, Edge, Office, every modern text field talks to TSF directly.',
    two: 'TSF runs in-process inside the app that needs it. It does not require a separate watchdog program like CTFMON to function.',
    replaced: 'nothing, this is the current standard',
    color: 'cyan'
  },
  {
    id: 'msctf',
    short: 'MSCTF.DLL',
    long: 'The runtime library',
    role: 'A file Windows loads',
    year: 'always-on',
    one: 'This is the file that does the actual CTF/TSF work. It loads into almost every program that handles text on your PC.',
    two: 'The TSF parts of this DLL are still needed. The legacy CTF parts get loaded too, but only get exercised when CTFMON.EXE pokes them. Disable CTFMON and those code paths go cold.',
    replaced: 'partially. TSF code in the same DLL is fine, CTF code is the leftover',
    color: 'warn'
  },
  {
    id: 'ctfmon',
    short: 'CTFMON.EXE',
    long: 'The watchdog process',
    role: 'A program that runs 24/7',
    year: 'always-on',
    one: 'A background program that monitors every active window and routes input service requests to the right handler. Originally designed to coordinate Office XP\'s input methods across multiple apps at once.',
    two: 'Modern Windows handles input routing inside DWM and inside each app\'s own TSF instance. CTFMON\'s coordination job has been done in-process since Vista. The program is still there, but it has nothing meaningful left to do.',
    replaced: 'DWM.EXE for routing, in-process TSF for per-app input',
    color: 'warn',
    star: true
  },
  {
    id: 'tabsvc',
    short: 'TABSVC.DLL',
    long: 'Tablet input service file',
    role: 'A file the service loads',
    year: 'always-on',
    one: 'Despite the "tablet" name, this file owns the touch keyboard, the handwriting panel, AND keeps CTFMON spawning whenever it dies.',
    two: 'On a desktop with no touchscreen and no pen, the touch and handwriting parts never get used. The only thing this file actively does on most PCs is resurrect CTFMON.',
    replaced: 'touch input now goes through Windows Input Platform on Win10+',
    color: 'warn'
  },
  {
    id: 'tims',
    short: 'TIMS',
    long: 'Text Input Management Service',
    role: 'The puppet master',
    year: 'always-on',
    one: 'A Windows service whose entire job is loading TabSvc.dll and keeping CTFMON running. Other parts of Windows check that this service exists during their own startup.',
    two: 'Disable the service entirely and Windows breaks. The desktop, Start, Search all fail because they expect to see it. Neuter it (let it exist but do nothing) and everything works fine.',
    replaced: 'cannot be removed safely, only neutralized',
    color: 'blood'
  },
  {
    id: 'dwm',
    short: 'DWM.EXE',
    long: 'Desktop Window Manager',
    role: 'The real input handler',
    year: 'modern',
    one: 'DWM draws every pixel on your screen. It also routes mouse and keyboard input to the active window. Introduced with Windows Vista. Mandatory since Windows 8.',
    two: 'DWM is fully capable of handling input on its own. When CTFMON is asleep, DWM picks up the same job with fewer steps and one less program in the chain.',
    replaced: 'nothing, this is what should be doing the job',
    color: 'acid',
    star: true
  }
]

const COLORS = {
  cyan: { ring: 'border-cyan', text: 'text-cyan', bg: 'bg-cyan', soft: 'bg-cyan/5' },
  warn: { ring: 'border-warn', text: 'text-warn', bg: 'bg-warn', soft: 'bg-warn/5' },
  blood: { ring: 'border-blood', text: 'text-blood', bg: 'bg-blood', soft: 'bg-blood/5' },
  acid: { ring: 'border-acid', text: 'text-acid', bg: 'bg-acid', soft: 'bg-acid/5' }
}

export default function WhatIsCTF() {
  const [active, setActive] = useState(null)

  return (
    <section className="pb-12">
      <div className="mb-10 max-w-3xl">
        <h3 className="font-display font-bold text-2xl md:text-3xl tracking-tight mb-3">
          The seven players in this story.
        </h3>
        <p className="text-muted text-sm md:text-base">
          Click any card to flip it. Each card shows what the piece does, and what part of modern Windows now does that same job.
          The two starred cards are the heroes and villains.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
        {TERMS.map((t, i) => (
          <Card
            key={t.id}
            term={t}
            isActive={active === t.id}
            onClick={() => setActive(active === t.id ? null : t.id)}
            delay={i * 0.04}
          />
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <ExpandedDetail
            term={TERMS.find(t => t.id === active)}
            onClose={() => setActive(null)}
          />
        )}
      </AnimatePresence>

      <Timeline />
    </section>
  )
}

function Card({ term, isActive, onClick, delay }) {
  const c = COLORS[term.color]
  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.4 }}
      onClick={onClick}
      className={`relative aspect-[2/3] border-2 transition-all duration-200 group p-4 flex flex-col ${
        isActive
          ? `${c.ring} ${c.soft} -translate-y-2`
          : 'border-line bg-panel hover:border-ink/40 hover:-translate-y-1'
      }`}
    >
      <div className={`absolute top-0 left-0 right-0 h-1 ${c.bg}`} />

      <div className="flex items-start justify-between">
        <div className={`text-[10px] font-mono tracking-widest ${c.text}`}>
          {term.year}
        </div>
        {term.star && (
          <div className={`${c.text} text-lg leading-none`}>★</div>
        )}
      </div>

      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <div className={`font-display font-black text-xl sm:text-2xl lg:text-xl xl:text-2xl ${c.text} leading-tight break-all`}>
            {term.short}
          </div>
        </div>
      </div>

      <div className="text-[10px] text-muted text-center leading-tight mt-auto">
        {term.role}
      </div>

      <div className="absolute bottom-1 right-2 text-[8px] text-muted/40 font-mono">
        {term.short[0]}
      </div>
    </motion.button>
  )
}

function ExpandedDetail({ term, onClose }) {
  const c = COLORS[term.color]
  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.25 }}
      className="overflow-hidden mt-6"
    >
      <div className={`brutal-box border-2 ${c.ring} ${c.soft} p-6 md:p-8`}>
        <div className="flex items-start justify-between mb-4 gap-4">
          <div>
            <div className={`text-xs ${c.text} tracking-[0.3em] mb-1`}>
              {term.role.toUpperCase()}
            </div>
            <h4 className={`font-display font-black text-3xl md:text-4xl ${c.text} leading-none`}>
              {term.short}
            </h4>
            <div className="text-muted text-sm mt-2">{term.long}</div>
          </div>
          <button
            onClick={onClose}
            className="text-muted hover:text-ink text-sm font-mono"
          >
            [close]
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-6">
          <div>
            <div className="text-[10px] text-muted tracking-widest mb-2">WHAT IT IS</div>
            <p className="text-ink/90 text-sm md:text-base leading-relaxed">{term.one}</p>
          </div>
          <div className={`md:border-l-2 ${c.ring} md:pl-5`}>
            <div className={`text-[10px] tracking-widest mb-2 ${c.text}`}>WHY IT'S OBSOLETE</div>
            <p className="text-ink/90 text-sm md:text-base leading-relaxed">{term.two}</p>
          </div>
          <div className="border-l-2 border-acid/40 pl-5">
            <div className="text-[10px] text-acid tracking-widest mb-2">REPLACED BY</div>
            <p className="text-acid/90 text-sm md:text-base leading-relaxed font-mono">{term.replaced}</p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

function Timeline() {
  const events = [
    { y: '2001', t: 'Microsoft creates CTF for Office XP', c: 'cyan', detail: 'Multi-source input was a real problem. CTF was a real solution.' },
    { y: '2002', t: 'CTFMON.EXE ships with Windows', c: 'cyan', detail: 'The watchdog program arrives to coordinate CTF clients.' },
    { y: '2007', t: 'TSF replaces CTF in Windows Vista', c: 'warn', detail: 'New apps target TSF in-process. CTFMON is now redundant for them.' },
    { y: '2007', t: 'DWM is introduced', c: 'warn', detail: 'The compositor takes over input routing. Another job CTFMON was doing.' },
    { y: '2012', t: 'Windows 8 makes DWM mandatory', c: 'warn', detail: 'DWM can no longer be turned off. Input routing through it is now universal.' },
    { y: '2019', t: 'Google reveals 20-year-old security flaw', c: 'blood', detail: 'CTFMON\'s communication channel had no access control. Patches followed, but the program stayed.' },
    { y: 'NOW', t: 'You flip the switch and break the chain', c: 'acid', detail: 'Two registry edits, one reboot. The legacy path goes dormant.' },
  ]
  return (
    <div className="mt-16">
      <div className="mb-6 max-w-3xl">
        <h3 className="font-display font-bold text-xl md:text-2xl tracking-tight mb-2">
          How we got here.
        </h3>
        <p className="text-muted text-sm">
          A short timeline of what replaced what. The takeaway: every job CTFMON was created to do has been
          handed off to a newer system, but the program itself was never retired.
        </p>
      </div>
      <div className="brutal-box p-6">
        <div className="space-y-4">
          {events.map((e, i) => (
            <div key={i} className="flex items-start gap-4">
              <div className={`font-display font-bold text-lg w-16 flex-shrink-0 leading-none pt-0.5 ${
                e.c === 'cyan' ? 'text-cyan' :
                e.c === 'warn' ? 'text-warn' :
                e.c === 'blood' ? 'text-blood' :
                e.c === 'acid' ? 'text-acid' : ''
              }`}>{e.y}</div>
              <div className="flex-1 border-b border-line/50 pb-3 last:border-0 last:pb-0">
                <div className="text-sm text-ink/95 font-bold">{e.t}</div>
                <div className="text-xs text-muted mt-1">{e.detail}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
