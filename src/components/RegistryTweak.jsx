import { AlertTriangle } from 'lucide-react'

export default function RegistryTweak() {
  return (
    <section className="pb-20">
      <div className="mb-8 max-w-3xl">
        <h3 className="font-display font-bold text-2xl md:text-3xl tracking-tight mb-3">
          The two edits that change everything.
        </h3>
        <p className="text-muted text-sm md:text-base">
          Back up your registry first. Both changes can be undone by setting the values back.
        </p>
      </div>

      <Advisory />

      {/* Tweak 1 - the important one */}
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-4 flex-wrap md:flex-nowrap">
          <div className="bg-acid text-bg px-3 py-1 font-mono text-xs font-bold whitespace-nowrap flex-shrink-0">RECOMMENDED</div>
          <h4 className="font-display text-lg md:text-2xl font-bold leading-tight">
            Tweak 01. Stop CTFMON from intercepting
          </h4>
        </div>

        <p className="text-muted text-sm mb-6 max-w-3xl">
          This is the only tweak most people need. It tells Windows the input service should stay asleep.
          CTFMON wakes up briefly, finds nothing to do, and goes idle.
        </p>

        <div className="grid md:grid-cols-2 gap-4">
          <RegPanel
            tag="LOCATION"
            color="cyan"
            content={
              <div className="font-mono text-xs md:text-sm break-all leading-relaxed">
                <span className="text-muted">HKLM</span>
                <span className="text-ink/60">\</span>Software
                <span className="text-ink/60">\</span>Microsoft
                <span className="text-ink/60">\</span><span className="text-cyan">Input</span>
              </div>
            }
          />
          <RegPanel
            tag="VALUES"
            color="acid"
            content={
              <div className="font-mono text-xs space-y-2">
                <Row name="InputServiceEnabled" type="DWORD" before="1" after="0" />
                <Row name="InputServiceEnabledForCCI" type="DWORD" before="1" after="0" />
              </div>
            }
          />
        </div>

        <RegInstructions
          disable="Set both DWORD values to 0."
          enable="Set both DWORD values back to 1."
          accent="acid"
        />
      </div>

      {/* Tweak 2 - the optional aggressive one */}
      <div className="mt-16">
        <div className="flex items-center gap-3 mb-4 flex-wrap md:flex-nowrap">
          <div className="border-2 border-warn text-warn px-3 py-1 font-mono text-xs font-bold whitespace-nowrap flex-shrink-0">OPTIONAL · ADVANCED</div>
          <h4 className="font-display text-lg md:text-2xl font-bold leading-tight">
            Tweak 02. Trick the service into failing
          </h4>
        </div>

        <p className="text-muted text-sm mb-6 max-w-3xl">
          Point the service at a different file that doesn't know how to do its job.
          The service tries to start, gets confused, and gives up, but Windows still thinks the service is there,
          so other parts of the system don't panic.
        </p>

        <div className="grid md:grid-cols-2 gap-4">
          <RegPanel
            tag="LOCATION"
            color="cyan"
            content={
              <div className="font-mono text-xs md:text-sm break-all leading-relaxed">
                <span className="text-muted">HKLM</span>
                <span className="text-ink/60">\</span>System
                <span className="text-ink/60">\</span>CurrentControlSet
                <span className="text-ink/60">\</span>Services
                <span className="text-ink/60">\</span><span className="text-cyan">TextInputManagementService</span>
                <span className="text-ink/60">\</span>Parameters
              </div>
            }
          />
          <RegPanel
            tag="VALUE"
            color="warn"
            content={
              <div className="font-mono text-xs space-y-2">
                <div>
                  <span className="text-muted">name:</span> ServiceDll <span className="text-muted">(REG_EXPAND_SZ)</span>
                </div>
                <div className="border-l-2 border-warn pl-2 py-1">
                  <div className="text-muted text-[10px]">DEFAULT</div>
                  <div>%SystemRoot%\System32\<span className="text-acid">TabSvc.dll</span></div>
                </div>
                <div className="border-l-2 border-acid pl-2 py-1">
                  <div className="text-muted text-[10px]">PATCHED</div>
                  <div>%SystemRoot%\System32\<span className="text-warn">MSCTF.DLL</span></div>
                </div>
              </div>
            }
          />
        </div>

        <RegInstructions
          disable={<>Change <code className="text-warn">ServiceDll</code> from <code className="text-acid">TabSvc.dll</code> to <code className="text-warn">MSCTF.DLL</code>.</>}
          enable={<>Set <code className="text-warn">ServiceDll</code> back to <code className="text-acid">TabSvc.dll</code>.</>}
          accent="warn"
        />
      </div>

      <div className="mt-12 brutal-box p-6 border-l-2 border-l-acid">
        <div className="flex items-start gap-3">
          <div className="text-acid text-2xl leading-none">!</div>
          <div>
            <div className="font-bold text-acid mb-2">
              Honest take: just do tweak 01.
            </div>
            <p className="text-sm text-ink/85 leading-relaxed">
              Tweak 02 is fun research but not necessary. Once tweak 01 is applied,
              CTFMON and the service become <span className="text-acid">idle puppets</span>. They
              sit there using almost no CPU, no per-keystroke activity, and the system runs the same
              as if they weren't there at all. There's no real benefit to disabling them outright.
            </p>
            <p className="text-sm text-ink/70 mt-3">
              Restart required for either tweak to take effect.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Advisory() {
  return (
    <div className="brutal-box p-5 mb-10 border-l-2 border-l-warn flex items-start gap-4">
      <AlertTriangle className="w-5 h-5 text-warn flex-shrink-0 mt-0.5" />
      <div className="text-sm">
        <span className="text-warn font-bold">Backup first.</span>
        <span className="text-ink/80"> Export the relevant keys, or set a System Restore point.
        Some Windows builds may behave slightly differently. Test in a low-stakes environment first.</span>
      </div>
    </div>
  )
}

function RegPanel({ tag, color, content }) {
  const colors = {
    cyan: 'border-cyan/40 text-cyan',
    acid: 'border-acid/40 text-acid',
    warn: 'border-warn/40 text-warn'
  }
  return (
    <div className={`bg-panel border ${colors[color]} p-5`}>
      <div className={`text-[10px] tracking-[0.3em] mb-3 ${colors[color].split(' ')[1]}`}>
        // {tag}
      </div>
      {content}
    </div>
  )
}

function Row({ name, type, before, after }) {
  return (
    <div className="flex items-center justify-between gap-3 py-1 border-b border-line/50 last:border-0">
      <span className="text-ink">{name}</span>
      <span className="flex items-center gap-2">
        <span className="text-[10px] text-muted">{type}</span>
        <span className="text-warn line-through">{before}</span>
        <span className="text-muted">→</span>
        <span className="text-acid font-bold">{after}</span>
      </span>
    </div>
  )
}

function RegInstructions({ disable, enable, accent }) {
  const colors = {
    acid: { dot: 'bg-acid', border: 'border-acid/40', text: 'text-acid' },
    warn: { dot: 'bg-warn', border: 'border-warn/40', text: 'text-warn' }
  }
  const c = colors[accent]
  return (
    <div className={`mt-5 grid sm:grid-cols-2 gap-3`}>
      <div className={`bg-panel border ${c.border} p-4 flex items-start gap-3`}>
        <span className={`${c.dot} w-2 h-2 mt-2 flex-shrink-0`} />
        <div>
          <div className={`text-[10px] tracking-[0.3em] ${c.text} mb-1`}>TO DISABLE</div>
          <div className="text-sm text-ink/90 leading-relaxed">{disable}</div>
        </div>
      </div>
      <div className="bg-panel border border-line p-4 flex items-start gap-3">
        <span className="bg-muted w-2 h-2 mt-2 flex-shrink-0" />
        <div>
          <div className="text-[10px] tracking-[0.3em] text-muted mb-1">TO RE-ENABLE</div>
          <div className="text-sm text-ink/90 leading-relaxed">{enable}</div>
        </div>
      </div>
    </div>
  )
}
