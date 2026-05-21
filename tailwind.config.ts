import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#2D5C42',
          dark:    '#1A3B29',
          deep:    '#0F2419',
          light:   '#3D7A58',
          muted:   '#6B9E84',
          pale:    '#EBF5EF',
          subtle:  '#F2F9F5',
        },
        emergency: '#dc2626',
        'emergency-light': '#fef2f2',
      },
      fontFamily: {
        sans:    ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-space-grotesk)', 'system-ui', 'sans-serif'],
        brand:   ['var(--font-montserrat)', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'section-grid-pattern':
          'linear-gradient(rgba(15,36,25,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(15,36,25,0.04) 1px, transparent 1px)',
        'dot-grid-pattern':
          'radial-gradient(rgba(15,36,25,0.07) 1px, transparent 1px)',
        'brand-gradient':
          'linear-gradient(135deg, #1A3B29 0%, #2D5C42 50%, #3D7A58 100%)',
        'hero-fade':
          'linear-gradient(180deg, rgba(45,92,66,0.06) 0%, transparent 60%)',
      },
      backgroundSize: {
        'grid': '60px 60px',
        'dots': '28px 28px',
      },
      animation: {
        'float':          'float 4s ease-in-out infinite',
        'pulse-ring':     'pulse-ring 2s cubic-bezier(0.4,0,0.6,1) infinite',
        'scroll-bounce':  'scroll-bounce 1.5s ease-in-out infinite',
        'spin-slow':      'spin 8s linear infinite',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%':     { transform: 'translateY(-18px)' },
        },
        'pulse-ring': {
          '0%':   { transform: 'scale(1)', opacity: '0.8' },
          '100%': { transform: 'scale(2.5)', opacity: '0' },
        },
        'scroll-bounce': {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%':     { transform: 'translateY(8px)' },
        },
      },
      boxShadow: {
        'brand':    '0 0 30px rgba(45,92,66,0.25)',
        'brand-sm': '0 0 15px rgba(45,92,66,0.15)',
        'card':     '0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)',
        'card-hover': '0 8px 30px rgba(45,92,66,0.12)',
      },
    },
  },
  plugins: [],
}

export default config
