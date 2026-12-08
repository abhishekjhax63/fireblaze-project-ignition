/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        /* FIREBLAZE — PROJECT INFERNO: one permanent obsidian palette */
        blaze: '#FF791F',
        ember: '#FF4500',
        crystal: '#FFC28A',
        obsidian: '#09090B',
        surface: '#18181D',
        surface2: '#222228',
        platinum: '#F8F9FC',
        muted: '#A1A1AA',
        faint: '#71717A',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'Sora', 'system-ui', 'sans-serif'],
        sans: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      screens: {
        xs: '390px',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.75rem',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { opacity: '0.55', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.04)' },
        },
        'sheen': {
          '0%': { transform: 'translateX(-120%) skewX(-18deg)' },
          '100%': { transform: 'translateX(220%) skewX(-18deg)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'rise-in': {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'spin-slow': {
          to: { transform: 'rotate(360deg)' },
        },
        'flame-flicker': {
          '0%, 100%': { transform: 'scaleY(1) translateY(0)', opacity: '1' },
          '35%': { transform: 'scaleY(1.08) translateY(-1px)', opacity: '0.94' },
          '70%': { transform: 'scaleY(0.95) translateY(1px)', opacity: '1' },
        },
      },
      animation: {
        'pulse-glow': 'pulse-glow 3.2s ease-in-out infinite',
        'sheen': 'sheen 2.4s ease-in-out infinite',
        'float-slow': 'float-slow 6s ease-in-out infinite',
        'rise-in': 'rise-in 0.5s cubic-bezier(0.22,1,0.36,1) both',
        'spin-slow': 'spin-slow 22s linear infinite',
        'flame-flicker': 'flame-flicker 2.6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
