import { motion } from 'framer-motion'

/**
 * EvidenceSlide
 * Single standalone slide. Same visual as the old carousel slide,
 * but no prev/next nav, no slide indicator, no carousel state.
 * Drop one anywhere on the page.
 */
export default function EvidenceSlide({
  badge,
  badgeTone,
  title,
  sub,
  icon: Icon,
  img,
  points,
  takeaway,
  takeawayTone,
  pretitle,
}) {
  return (
    <section className="pb-12">
      {pretitle && (
        <div className="mb-6 max-w-3xl">
          <h3 className="font-display font-bold text-2xl md:text-3xl tracking-tight mb-3">
            {pretitle.heading}
          </h3>
          {pretitle.sub && (
            <p className="text-muted text-sm md:text-base">{pretitle.sub}</p>
          )}
        </div>
      )}

      <div className="brutal-box p-0 overflow-hidden relative">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="grid lg:grid-cols-2 gap-0"
        >
          {/* Text side */}
          <div className="p-6 md:p-8 flex flex-col">
            <BadgeRow tone={badgeTone} label={badge} icon={Icon} />

            <h4 className="font-display font-bold text-2xl md:text-3xl leading-tight mt-4 mb-2">
              {title}
            </h4>
            <div className="text-xs text-muted mb-6 font-mono">{sub}</div>

            <div className="space-y-4 flex-1">
              {points.map((p, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + i * 0.06, duration: 0.3 }}
                  className="border-l-2 border-line pl-4"
                >
                  <div className={`text-xs font-mono font-bold mb-1 ${
                    badgeTone === 'warn' ? 'text-warn' :
                    badgeTone === 'acid' ? 'text-acid' :
                    'text-blood'
                  }`}>
                    {p.emph}
                  </div>
                  <div className="text-sm text-ink/85 leading-relaxed">{p.body}</div>
                </motion.div>
              ))}
            </div>

            <Takeaway tone={takeawayTone} text={takeaway} />
          </div>

          {/* Image side */}
          <div className="bg-bg/60 border-l border-line p-4 md:p-6 flex items-center justify-center">
            <ImageFrame src={img} tone={badgeTone} alt={title} />
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function BadgeRow({ tone, label, icon: Icon }) {
  const tones = {
    warn: 'border-warn text-warn',
    acid: 'border-acid text-acid',
    blood: 'border-blood text-blood',
  }
  return (
    <div className="flex items-center gap-3">
      <div className={`border-2 px-3 py-1 font-mono text-[10px] font-bold tracking-widest ${tones[tone]}`}>
        {label}
      </div>
      {Icon && (
        <Icon className={`w-5 h-5 ${
          tone === 'warn' ? 'text-warn' :
          tone === 'acid' ? 'text-acid' :
          'text-blood'
        }`} />
      )}
    </div>
  )
}

function ImageFrame({ src, tone, alt }) {
  const tones = {
    warn: 'border-warn/60',
    acid: 'border-acid/60',
    blood: 'border-blood/60',
  }

  if (!src) {
    return (
      <div className="w-full aspect-[4/5] border-2 border-dashed border-line flex flex-col items-center justify-center text-center p-8">
        <div className="text-muted text-xs font-mono mb-2">// missing image</div>
        <div className="text-muted/70 text-xs">drop your screenshot in src/images/</div>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ scale: 0.96, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.15, duration: 0.4 }}
      className={`relative border-2 ${tones[tone]} bg-bg`}
    >
      <img
        src={src}
        alt={alt}
        className="w-full h-auto max-h-[480px] object-contain block"
      />
    </motion.div>
  )
}

function Takeaway({ tone, text }) {
  const tones = {
    warn: 'bg-warn/10 border-warn text-warn',
    acid: 'bg-acid/10 border-acid text-acid',
    blood: 'bg-blood/10 border-blood text-blood',
  }
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.4, duration: 0.4 }}
      className={`mt-6 border-l-4 ${tones[tone]} p-4`}
    >
      <div className="text-[10px] tracking-[0.3em] mb-1 opacity-70">TAKEAWAY</div>
      <div className="text-sm font-bold leading-snug">
        {text}
      </div>
    </motion.div>
  )
}
