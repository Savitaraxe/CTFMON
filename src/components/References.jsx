import { ExternalLink } from 'lucide-react'

const REFS = [
  {
    cat: 'PRIMARY SOURCE',
    title: 'Down the Rabbit-Hole...',
    author: 'Tavis Ormandy · Project Zero · 2019',
    desc: 'The original deep-dive into CTF and its 20-year-old security flaws. Required reading if you want the full story.',
    url: 'https://googleprojectzero.blogspot.com/2019/08/down-rabbit-hole.html',
    accent: 'blood'
  },
  {
    cat: 'NEWS COVERAGE',
    title: 'Windows CTF Flaws Enable Attackers to Fully Compromise Systems',
    author: 'BleepingComputer · 2019',
    desc: 'A clear breakdown of what attackers could do with the flaw, in plain English.',
    url: 'https://www.bleepingcomputer.com/news/microsoft/windows-ctf-flaws-enable-attackers-to-fully-compromise-systems/',
    accent: 'warn'
  },
  {
    cat: 'NEWS COVERAGE',
    title: '20-Year-Old Unpatched Flaw Affecting All Versions of Windows',
    author: 'The Hacker News · 2019',
    desc: 'A short summary of the CTFMON issues and how they affected every Windows version.',
    url: 'https://thehackernews.com/2019/08/ctfmon-windows-vulnerabilities.html',
    accent: 'warn'
  },
  {
    cat: 'OFFICIAL DOCS',
    title: 'Text Services Framework: Microsoft Learn',
    author: 'Microsoft',
    desc: 'Microsoft\'s own documentation for the framework that CTFMON sits beneath.',
    url: 'https://learn.microsoft.com/en-us/windows/win32/tsf/text-services-framework',
    accent: 'cyan'
  },
  {
    cat: 'COMMUNITY',
    title: 'Microsoft Terminal: InputServiceEnabled discussion',
    author: 'GitHub · microsoft/terminal · 2020',
    desc: 'Where the InputServiceEnabled setting first showed up in public bug reports. Treated as a workaround at the time, never explained.',
    url: 'https://github.com/microsoft/terminal/wiki/Unable-to-type-in-the-Terminal%3F',
    accent: 'acid'
  },
  {
    cat: 'TOOL',
    title: 'Process Explorer (Sysinternals)',
    author: 'Mark Russinovich · Microsoft',
    desc: 'The free measurement tool. Use it to verify your changes worked.',
    url: 'https://learn.microsoft.com/en-us/sysinternals/downloads/process-explorer',
    accent: 'cyan'
  },
  {
    cat: 'COMMUNITY',
    title: 'How to kill ctfmon.exe: ElevenForum',
    author: 'Windows 11 Forum · 2023+',
    desc: 'A long thread of people trying to disable CTFMON. Most break their PC. Useful as a record of what NOT to do.',
    url: 'https://www.elevenforum.com/t/how-to-kill-ctfmon-exe.21142/',
    accent: 'warn'
  }
]

export default function References() {
  return (
    <section className="pb-20">
      <div className="mb-8 max-w-3xl">
        <h3 className="font-display font-bold text-2xl md:text-3xl tracking-tight mb-3">
          Sources and further reading.
        </h3>
        <p className="text-muted text-sm md:text-base">
          Click any card to open the source. These corroborate everything covered above.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-px bg-line">
        {REFS.map((r, i) => (
          <RefCard key={i} {...r} />
        ))}
      </div>
    </section>
  )
}

function RefCard({ cat, title, author, desc, url, accent }) {
  const colors = {
    cyan: 'text-cyan',
    warn: 'text-warn',
    blood: 'text-blood',
    acid: 'text-acid'
  }
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="bg-panel p-6 block group hover:bg-line/30 transition relative"
    >
      <div className="flex items-start justify-between mb-3">
        <div className={`text-[10px] tracking-[0.3em] ${colors[accent]}`}>{cat}</div>
        <ExternalLink size={14} className="text-muted group-hover:text-acid transition" />
      </div>
      <h4 className="font-display font-bold text-lg leading-tight mb-2 group-hover:text-acid transition">
        {title}
      </h4>
      <div className="text-[10px] text-muted mb-3">{author}</div>
      <p className="text-sm text-ink/75 leading-relaxed">{desc}</p>
      <div className="text-[10px] text-muted mt-4 truncate font-mono">
        {url.replace('https://', '')}
      </div>
    </a>
  )
}
