import { useState, useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import WhatIsCTF from './components/WhatIsCTF'
import PipelineDiagram from './components/PipelineDiagram'
import { SlideBefore, SlideAfter, SlideInconsistent } from './components/EvidenceSlides'
import RegistryTweak from './components/RegistryTweak'
import SecurityAngle from './components/SecurityAngle'
import References from './components/References'
import Footer from './components/Footer'
import SectionDivider from './components/SectionDivider'

export default function App() {
  const [boot, setBoot] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setBoot(true), 1400)
    return () => clearTimeout(t)
  }, [])

  if (!boot) return <BootScreen />

  return (
    <div className="min-h-screen bg-bg text-ink">
      <Header />
      <main className="max-w-[1400px] mx-auto px-6 md:px-10 pb-20">
        <Hero />

        {/* Lead with the evidence: what default Windows actually does */}
        <SlideBefore />

        {/* ACT 01. THE PROBLEM */}
        <SectionDivider id="problem" num="01" label="THE PROBLEM" sub="What a single keystroke actually does on your machine right now." />
        <PipelineDiagram />
        <SlideInconsistent />

        {/* SIDE SECTION. CONCEPTS / VOCABULARY */}
        <SectionDivider tone="sub" num="REF" label="CONCEPTS · VOCABULARY · TIMELINE" sub="Background on every piece in the chain. What CTF, TSF, MSCTF.DLL, CTFMON, TabSvc, TIMS, and DWM actually are. Skim it or skip it — the rest of the page does not depend on it." />
        <WhatIsCTF />

        {/* ACT 02. THE SOLUTION */}
        <SectionDivider id="solution" num="02" label="THE SOLUTION" sub="Two registry edits. One reboot. The chain breaks cleanly." />
        <RegistryTweak />
        <SlideAfter />

        {/* ACT 03. THE IMPACT */}
        <SectionDivider id="impact" num="03" label="THE IMPACT" sub="Why this matters, beyond just saving a bit of CPU." />
        <SecurityAngle />
        <References />
      </main>
      <Footer />
    </div>
  )
}

function BootScreen() {
  const [lines, setLines] = useState([])
  const sequence = [
    '> initializing CTF.deepdive shell',
    '> loading msctf.dll                                    [OK]',
    '> probing ctfmon.exe                                   [PID 4172]',
    '> mapping TextInputManagementService -> tabsvc.dll     [OK]',
    '> hooking DWM input compositor                         [OK]',
    '> ready.'
  ]

  useEffect(() => {
    sequence.forEach((line, i) => {
      setTimeout(() => setLines(prev => [...prev, line]), i * 180)
    })
  }, [])

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center font-mono text-acid p-8">
      <div className="w-full max-w-2xl">
        {lines.map((l, i) => (
          <div key={i} className="text-sm md:text-base">{l}</div>
        ))}
        <div className="inline-block w-2 h-4 bg-acid animate-pulse mt-1" />
      </div>
    </div>
  )
}
