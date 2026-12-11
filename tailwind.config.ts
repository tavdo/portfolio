import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#050505',
        surface: '#111111',
        'glass-bg': 'rgba(255, 255, 255, 0.04)',
        'glass-border': 'rgba(255, 255, 255, 0.08)',
        'neon-cyan': '#e8e8e8',
        'neon-violet': '#a1a1aa',
        'text-primary': '#f4f4f5',
        'text-secondary': '#a1a1aa',
        'text-accent': '#f4f4f5',
      },
      fontFamily: {
        display: ['"Archivo Black"', '"Noto Sans Georgian"', 'sans-serif'],
        body: ['Inter', '"Noto Sans Georgian"', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        geo: ['"Noto Sans Georgian"', 'Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        glass: '0 8px 32px rgba(0, 0, 0, 0.4)',
        neon: '0 0 20px rgba(255, 255, 255, 0.08)',
        'neon-strong': '0 0 30px rgba(255, 255, 255, 0.12)',
      },
      animation: {
        shimmer: 'shimmer 3s ease-in-out infinite',
        blink: 'blink 1s step-end infinite',
        pulse: 'pulse-glow 2s ease-in-out infinite',
        marquee: 'marquee 42s linear infinite',
        smoke: 'smoke 18s ease-in-out infinite',
      },
      keyframes: {
        shimmer: {
          '0%, 100%': { textShadow: '0 0 10px rgba(255,255,255,0.12)' },
          '50%': { textShadow: '0 0 22px rgba(255,255,255,0.22)' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '1' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        smoke: {
          '0%, 100%': { transform: 'translate(-8%, 6%) scale(1)' },
          '50%': { transform: 'translate(10%, -10%) scale(1.18)' },
        },
      },
    },
  },
  plugins: [],
} satisfies Config
