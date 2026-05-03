export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-bg/95 backdrop-blur border-b border-line">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-acid text-bg flex items-center justify-center font-black text-lg">
            &gt;_
          </div>
          <div className="leading-none">
            <div className="text-xs text-muted tracking-[0.3em]">CTF.DEEPDIVE</div>
            <div className="text-sm font-bold">INPUT_PIPELINE_REVERSE</div>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-2">
          <NavBtn href="#problem" color="warn">01 · PROBLEM</NavBtn>
          <NavBtn href="#solution" color="acid">02 · SOLUTION</NavBtn>
          <NavBtn href="#impact" color="cyan">03 · IMPACT</NavBtn>
        </nav>

        <div className="hidden md:flex items-center gap-2 text-xs">
          <div className="w-2 h-2 rounded-full bg-acid animate-pulse" />
          <span className="text-muted">live</span>
        </div>
      </div>
    </header>
  )
}

function NavBtn({ href, color, children }) {
  const colors = {
    warn: 'border-warn/60 text-warn hover:bg-warn hover:text-bg',
    acid: 'border-acid/60 text-acid hover:bg-acid hover:text-bg',
    cyan: 'border-cyan/60 text-cyan hover:bg-cyan hover:text-bg'
  }
  return (
    <a
      href={href}
      className={`px-4 py-2 border-2 ${colors[color]} text-xs font-bold tracking-widest transition-all duration-150`}
    >
      {children}
    </a>
  )
}
