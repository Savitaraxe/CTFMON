import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function PipelineDiagram() {
  const [mode, setMode] = useState('before')
  const [pulse, setPulse] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => setPulse(p => p + 1), 1800)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="pb-20">
      <div className="mb-8 max-w-3xl">
        <h3 className="font-display font-bold text-2xl md:text-3xl tracking-tight mb-3">
          What a keystroke actually does.
        </h3>
        <p className="text-muted text-sm md:text-base">
          Toggle the switch. Watch how many extra stops your keypress makes when CTFMON is in the way.
        </p>
      </div>

      <div className="flex items-center gap-3 mb-8">
        <button
          onClick={() => setMode('before')}
          className={`px-5 py-2.5 font-mono text-sm border-2 transition font-bold ${
            mode === 'before'
              ? 'bg-warn text-bg border-warn'
              : 'border-warn/40 text-warn hover:border-warn'
          }`}
        >
          [-] HOW IT WORKS NOW
        </button>
        <button
          onClick={() => setMode('after')}
          className={`px-5 py-2.5 font-mono text-sm border-2 transition font-bold ${
            mode === 'after'
              ? 'bg-acid text-bg border-acid'
              : 'border-acid/40 text-acid hover:border-acid'
          }`}
        >
          [+] OUR FIX
        </button>
      </div>

      <div className="brutal-box p-4 md:p-8 dotgrid">
        <div className="aspect-[16/10] w-full relative">
          <svg viewBox="0 0 1000 600" className="w-full h-full">
            <defs>
              <marker id="arrow-acid" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M0,0 L10,5 L0,10 z" fill="#c5ff00"/>
              </marker>
              <marker id="arrow-warn" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M0,0 L10,5 L0,10 z" fill="#ff5c1f"/>
              </marker>
              <marker id="arrow-cyan" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M0,0 L10,5 L0,10 z" fill="#00e1ff"/>
              </marker>
              <marker id="arrow-muted" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M0,0 L10,5 L0,10 z" fill="#7a7a7a"/>
              </marker>
            </defs>

            {/* HARDWARE */}
            <Box x={40} y={250} w={140} h={80} label="KEYBOARD" sub="your hardware" color="#7a7a7a" />

            {/* Kernel */}
            <Box x={220} y={250} w={140} h={80} label="WINDOWS CORE" sub="kernel input" color="#7a7a7a" />

            {/* CTFMON path - only in BEFORE - shown as PARALLEL OVERHEAD, not a gate */}
            <AnimatePresence>
              {mode === 'before' && (
                <motion.g
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <Box x={420} y={120} w={170} h={90} label="CTFMON.EXE" sub="parallel overhead" color="#ff5c1f" highlight />
                  <Box x={420} y={50} w={170} h={50} label="MSCTF.DLL" sub="loaded everywhere" color="#ff5c1f" small />
                  <Box x={620} y={50} w={210} h={90} label="Text Input Service" sub="keeps ctfmon alive" color="#ff2d55" highlight />

                  {/* fork going UP from kernel to CTFMON - this is the NOTIFICATION, not the input itself */}
                  <path d="M 290 250 Q 290 200 420 165" stroke="#ff5c1f" strokeWidth="2" fill="none"
                    strokeDasharray="4 4" markerEnd="url(#arrow-warn)" className="flow-line" />

                  {/* CTFMON to MSCTF.DLL */}
                  <path d="M 505 120 L 505 100" stroke="#ff5c1f" strokeWidth="1.5" fill="none" />

                  {/* MSCTF / Text Input Service */}
                  <path d="M 590 75 L 620 75" stroke="#ff2d55" strokeWidth="1.5" fill="none"
                    strokeDasharray="2 4" markerEnd="url(#arrow-muted)" />
                  <path d="M 620 95 L 590 165" stroke="#ff2d55" strokeWidth="1.5" fill="none"
                    strokeDasharray="2 4" />

                  {/* CTFMON loops back to itself (does nothing useful, just burns cycles) */}
                  <path d="M 505 210 Q 540 230 505 240 Q 470 230 505 210" stroke="#ff5c1f" strokeWidth="1.5" fill="none"
                    opacity="0.5" />

                  <text x="295" y="220" fontSize="10" fill="#ff5c1f" fontFamily="monospace">
                    ↑ notify
                  </text>
                  <text x="395" y="240" fontSize="11" fill="#ff5c1f" fontFamily="monospace">
                    burns cycles in parallel
                  </text>
                </motion.g>
              )}
            </AnimatePresence>

            {/* DWM core - always present */}
            <Box x={580} y={250} w={170} h={80} label="DWM.EXE" sub="real input handler" color={mode === 'after' ? '#c5ff00' : '#ff9b00'} highlight={true} />

            {/* CSRSS */}
            <Box x={400} y={380} w={140} h={70} label="CSRSS.EXE" sub="raw input" color="#7a7a7a" small />

            {/* App */}
            <Box x={810} y={250} w={150} h={80} label="YOUR APP" sub="gets the keypress" color="#00e1ff" highlight />

            {/* Direct path lines */}
            <path d="M 180 290 L 220 290" stroke={mode === 'after' ? '#c5ff00' : '#ff9b00'} strokeWidth="2" fill="none" markerEnd={mode === 'after' ? 'url(#arrow-acid)' : 'url(#arrow-warn)'} />

            {/* Win32k -> CSRSS */}
            <path d="M 290 330 L 400 410" stroke="#7a7a7a" strokeWidth="1.5" fill="none" strokeDasharray="3 3" />

            {/* CSRSS -> DWM */}
            <path d="M 540 410 Q 600 380 600 330" stroke="#7a7a7a" strokeWidth="1.5" fill="none" strokeDasharray="3 3" />

            {/* MAIN INPUT PATH: Kernel -> DWM (always exists, even in BEFORE mode — this is the real flow) */}
            {mode === 'after' ? (
              <motion.path
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.6 }}
                d="M 360 290 L 580 290"
                stroke="#c5ff00"
                strokeWidth="3"
                fill="none"
                markerEnd="url(#arrow-acid)"
                className="flow-line-fast"
              />
            ) : (
              <path
                d="M 360 290 L 580 290"
                stroke="#ff9b00"
                strokeWidth="3"
                fill="none"
                markerEnd="url(#arrow-warn)"
                className="flow-line"
              />
            )}

            {/* DWM -> App */}
            <path d="M 750 290 L 810 290" stroke="#00e1ff" strokeWidth="2.5" fill="none" markerEnd="url(#arrow-cyan)" className="flow-line" />

            {/* Annotations */}
            {mode === 'before' && (
              <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
                <text x="470" y="270" fontSize="11" fill="#ff9b00" fontFamily="monospace" textAnchor="middle">
                  ↓ input still flows through DWM
                </text>
                <text x="500" y="555" fontSize="13" fill="#ff5c1f" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
                  CTFMON RUNS IN PARALLEL · BURNS CYCLES · DOES NO USEFUL WORK
                </text>
              </motion.g>
            )}
            {mode === 'after' && (
              <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
                <text x="470" y="270" fontSize="11" fill="#c5ff00" fontFamily="monospace" textAnchor="middle">
                  ↓ same direct path, no parallel overhead
                </text>
                <text x="500" y="555" fontSize="13" fill="#c5ff00" fontFamily="monospace" textAnchor="middle" fontWeight="bold">
                  CTFMON ASLEEP · DWM IN CONTROL · CLEAN PATH
                </text>
              </motion.g>
            )}

            {/* Pulse dot showing keystroke */}
            {mode === 'before' ? (
              <g key={`pulse-before-${pulse}`}>
                {/* MAIN dot - travels normal path: keyboard -> kernel -> DWM -> app (same as green) */}
                <motion.circle
                  cy={290}
                  r={7}
                  fill="#ff9b00"
                  animate={{
                    cx: [110, 290, 665, 885],
                    opacity: [1, 1, 1, 0]
                  }}
                  transition={{ duration: 1.4, ease: 'linear' }}
                />

                {/* PARALLEL OVERHEAD dot - forks UP at the kernel, goes to CTFMON, dies there */}
                {/* Starts at kernel center (290,290), curves up to CTFMON (505,165), then fades out */}
                <motion.circle
                  r={5}
                  fill="#ff5c1f"
                  animate={{
                    cx: [290, 290, 380, 505, 505, 505],
                    cy: [290, 290, 220, 165, 165, 165],
                    opacity: [0, 0.9, 0.9, 0.9, 0.5, 0],
                    scale: [1, 1, 1, 1, 1.4, 0.6]
                  }}
                  transition={{
                    duration: 1.4,
                    ease: 'linear',
                    times: [0, 0.15, 0.35, 0.55, 0.75, 1]
                  }}
                />

                {/* Trail behind the parallel dot (ghost) */}
                <motion.circle
                  r={9}
                  fill="#ff5c1f"
                  opacity={0.2}
                  animate={{
                    cx: [290, 290, 380, 505, 505, 505],
                    cy: [290, 290, 220, 165, 165, 165],
                    opacity: [0, 0.2, 0.2, 0.2, 0.1, 0]
                  }}
                  transition={{
                    duration: 1.4,
                    ease: 'linear',
                    times: [0, 0.15, 0.35, 0.55, 0.75, 1],
                    delay: 0.05
                  }}
                />
              </g>
            ) : (
              <motion.circle
                key={`pulse-after-${pulse}`}
                cy={290}
                r={7}
                fill="#c5ff00"
                animate={{
                  cx: [110, 290, 665, 885],
                  opacity: [1, 1, 1, 0]
                }}
                transition={{ duration: 1.4, ease: 'linear' }}
              />
            )}
          </svg>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-px bg-line mt-px">
        <ComparePanel
          title="HOW IT WORKS NOW"
          color="warn"
          items={[
            'CTFMON gets notified on every keypress you make',
            'It processes the notification in its own loop, in parallel',
            'A service runs full-time keeping CTFMON alive',
            'Your input still flows through DWM either way',
            'CTFMON does not gate the input, it just burns cycles next to it'
          ]}
        />
        <ComparePanel
          title="AFTER OUR FIX"
          color="acid"
          items={[
            'CTFMON starts, fails, and goes idle',
            'DWM handles your input directly',
            'Windows still thinks the service exists',
            'CPU usage drops to baseline',
            'One registry edit to undo it all'
          ]}
        />
      </div>
    </section>
  )
}

function Box({ x, y, w, h, label, sub, color, highlight, small }) {
  return (
    <g>
      <rect
        x={x} y={y} width={w} height={h}
        fill={highlight ? color : '#111111'}
        stroke={color}
        strokeWidth={highlight ? 2 : 1.5}
        opacity={highlight ? 0.95 : 1}
      />
      <rect x={x} y={y} width={w} height={4} fill={color} />
      <text
        x={x + w/2} y={y + h/2 - 2}
        fontSize={small ? 12 : 14}
        fontFamily="'Space Mono', monospace"
        fontWeight="bold"
        fill={highlight ? '#0a0a0a' : color}
        textAnchor="middle"
      >
        {label}
      </text>
      <text
        x={x + w/2} y={y + h/2 + 14}
        fontSize="10"
        fontFamily="monospace"
        fill={highlight ? '#0a0a0a' : '#7a7a7a'}
        textAnchor="middle"
      >
        {sub}
      </text>
    </g>
  )
}

function ComparePanel({ title, color, items }) {
  const colorMap = {
    warn: { text: 'text-warn', dot: 'bg-warn' },
    acid: { text: 'text-acid', dot: 'bg-acid' }
  }
  const c = colorMap[color]
  return (
    <div className="bg-panel p-6">
      <div className={`text-xs ${c.text} tracking-[0.3em] mb-4 font-bold`}>
        {title}
      </div>
      <ul className="space-y-2">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-3 text-sm">
            <span className={`w-1.5 h-1.5 ${c.dot} mt-2 flex-shrink-0`} />
            <span className="text-ink/90">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
