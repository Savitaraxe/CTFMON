/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
        display: ['"Space Mono"', 'monospace'],
        sans: ['"Inter"', 'system-ui']
      },
      colors: {
        bg: '#0a0a0a',
        panel: '#111111',
        line: '#1f1f1f',
        ink: '#e6e6e6',
        muted: '#7a7a7a',
        acid: '#c5ff00',
        warn: '#ff5c1f',
        cyan: '#00e1ff',
        blood: '#ff2d55'
      },
      animation: {
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'flow': 'flow 2s linear infinite',
        'scan': 'scan 8s linear infinite',
        'flicker': 'flicker 4s linear infinite'
      },
      keyframes: {
        flow: {
          '0%': { strokeDashoffset: '20' },
          '100%': { strokeDashoffset: '0' }
        },
        scan: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100vh)' }
        },
        flicker: {
          '0%, 100%': { opacity: '1' },
          '92%': { opacity: '1' },
          '93%': { opacity: '0.6' },
          '94%': { opacity: '1' }
        }
      }
    }
  },
  plugins: []
}
