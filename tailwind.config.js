/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
    './data/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        'vm-red':    '#E63946',
        'vm-orange': '#FF4500',
        'vm-deep':   '#080808',
        'vm-main':   '#121212',
        'vm-card':   '#181818',
        'vm-elev':   '#1e1e1e',
        'vm-border': 'rgba(255,255,255,0.07)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system'],
        heading: ['Poppins', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'glow-red':    '0 0 30px rgba(230,57,70,0.4), 0 0 60px rgba(230,57,70,0.15)',
        'glow-red-sm': '0 0 15px rgba(230,57,70,0.3)',
        'glow-orange': '0 0 20px rgba(255,69,0,0.35)',
        'logo-glow': '0 0 20px rgba(230, 57, 70, 0.3)',
        'logo-glow-lg': '0 0 30px rgba(230, 57, 70, 0.4)',
      },
      backgroundImage: {
        'logo-gradient': 'radial-gradient(circle, rgba(230,57,70,0.05) 0%, transparent 70%)',
      },
      animation: {
        'pulse-slow':   'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow':    'spin 4s linear infinite',
        'blink':        'blink 1.4s step-start infinite',
        'wa-pulse':     'waPulse 2.5s ease-in-out infinite',
        'slide-up':     'slideUp 0.5s ease forwards',
        'flicker':      'flicker 0.6s ease-out forwards',
      },
      keyframes: {
        blink: {
          '0%,100%': { opacity: 1 },
          '50%':     { opacity: 0 },
        },
        waPulse: {
          '0%,100%': { boxShadow: '0 0 0 0 rgba(29,185,84,0.4)' },
          '50%':     { boxShadow: '0 0 0 14px rgba(29,185,84,0)' },
        },
        slideUp: {
          from: { opacity: 0, transform: 'translateY(20px)' },
          to:   { opacity: 1, transform: 'translateY(0)' },
        },
        flicker: {
          '0%':   { opacity: 0 },
          '20%':  { opacity: 0.6 },
          '40%':  { opacity: 0.2 },
          '60%':  { opacity: 0.9 },
          '80%':  { opacity: 0.5 },
          '100%': { opacity: 1 },
        },
      },
      clipPath: {
        angled: 'polygon(8px 0%,100% 0%,calc(100% - 8px) 100%,0% 100%)',
        'angled-lg': 'polygon(16px 0%,100% 0%,calc(100% - 16px) 100%,0% 100%)',
        hex: 'polygon(50% 0%,100% 25%,100% 75%,50% 100%,0% 75%,0% 25%)',
      },
    },
  },
  plugins: [],
};