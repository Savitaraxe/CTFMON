# CTF.DEEPDIVE

An interactive web app explaining the Windows input pipeline and the registry tweaks to get CTFMON.EXE out of the hot path.

## Stack

- **Vite** (dev server / bundler)
- **React 18**
- **Tailwind CSS** (custom dark/brutalist theme)
- **Framer Motion** (animations)
- **Lucide React** (icons)

No backend. Everything runs locally in the browser.

## Setup

You need Node.js (18+) and npm. Git is optional.

```bash
# 1. Install dependencies
npm install

# 2. Run dev server (opens http://localhost:5173 automatically)
npm run dev

# 3. (Optional) Build for production
npm run build
npm run preview
```

That's it. Open http://localhost:5173 in your browser.

## VS Code Recommended Extensions

Install these for the smoothest editing experience:

- **ES7+ React/Redux/React-Native snippets** (`dsznajder.es7-react-js-snippets`)
- **Tailwind CSS IntelliSense** (`bradlc.vscode-tailwindcss`)
- **Prettier - Code formatter** (`esbenp.prettier-vscode`)
- **Auto Rename Tag** (`formulahendry.auto-rename-tag`)

You can install them all from the Extensions panel (Ctrl+Shift+X) or via command line:

```bash
code --install-extension dsznajder.es7-react-js-snippets
code --install-extension bradlc.vscode-tailwindcss
code --install-extension esbenp.prettier-vscode
code --install-extension formulahendry.auto-rename-tag
```

## Project Structure

```
ctf-deepdive/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    └── components/
        ├── Header.jsx
        ├── Ticker.jsx
        ├── Hero.jsx
        ├── SectionHeader.jsx
        ├── WhatIsCTF.jsx          (interactive vocabulary)
        ├── PipelineDiagram.jsx    (before/after SVG flow)
        ├── KeystrokeDemo.jsx      (live trace simulator)
        ├── RegistryTweak.jsx      (the actual reg edits)
        ├── ProcessExplorerGuide.jsx (measurement steps)
        ├── SecurityAngle.jsx      (Project Zero context)
        ├── References.jsx        (real article links)
        └── Footer.jsx
```

## What's in the App

The site is now organized as a **3-act narrative**:

**ACT 01 — THE PROBLEM**
- Hero opening (CTFMON is a 25-year leftover from Office XP)
- 7 playing-card grid: CTF, TSF, MSCTF.DLL, CTFMON.EXE, TABSVC.DLL, TIMS, DWM.EXE — all visible at once, click any card to flip and see expanded details
- Interactive pipeline diagram with before/after toggle
- Live keystroke demo where you type and see hop-by-hop trace

**ACT 02 — THE SOLUTION**
- The two registry tweaks with copy-to-clipboard CMD blocks
- "Just do tweak 01" honest-take callout
- Process Explorer measurement guide with simulated chart

**ACT 03 — THE IMPACT**
- Security angle (Project Zero / Tavis Ormandy)
- Historical timeline 2001 → now
- References to real articles, docs, and tools

## Design Notes

- **Header navigation** uses 3 high-contrast colored buttons (orange / green / cyan) matching the 3 acts
- **Inline tooltips**: any technical term that has to stay (like "ALPC" or "Context Switch Delta") is wrapped in a click-to-reveal popover via the `TermPop` component
- **No scrolling ticker** at the top — removed for cleanliness
- **No `// xxx_inspect` style headers** inside cards — replaced with plain language

## Notes

- All registry commands include both apply and revert versions
- The advisory is clear: only Tweak 01 (InputServiceEnabled DWORDs) is recommended for most people
- Tweak 02 (TabSvc.dll redirect) is documented but flagged as optional/aggressive
- All citations link to real, reputable sources
