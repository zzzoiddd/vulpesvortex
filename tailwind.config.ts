import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'fox-orange': {
          DEFAULT: '#FF5722',
          dark: '#D84315',
          light: '#FF8A65',
        },
        'vortex-cyan': {
          DEFAULT: '#00D9FF',
          dark: '#00B8D4',
          light: '#80ECFF',
        },
        'vortex-purple': {
          DEFAULT: '#6B2EFF',
          dark: '#5A1FDB',
          light: '#9D6EFF',
        },
        bg: {
          darkest: '#0D0D15',
          dark: '#1A1D29',
          card: '#1E1E2E',
          'card-hover': '#2A2A40',
          input: '#252535',
        },
        text: {
          primary: '#F8F9FA',
          secondary: 'rgba(248, 249, 250, 0.7)',
          tertiary: 'rgba(248, 249, 250, 0.5)',
        },
        accent: {
          success: '#00E676',
          warning: '#FFC107',
          error: '#FF1744',
          info: '#00D9FF',
        },
        border: {
          subtle: 'rgba(248, 249, 250, 0.08)',
          DEFAULT: 'rgba(248, 249, 250, 0.12)',
          strong: 'rgba(248, 249, 250, 0.18)',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        body: ['var(--font-body)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      backgroundImage: {
        'gradient-hero': 'linear-gradient(135deg, #1A0B2E 0%, #16213E 50%, #0F3460 100%)',
        'gradient-card': 'linear-gradient(135deg, #1E1E2E 0%, #2A2A40 100%)',
        'gradient-accent': 'linear-gradient(90deg, #FF5722 0%, #00D9FF 100%)',
      },
      boxShadow: {
        'glow-orange': '0 0 20px rgba(255, 87, 34, 0.3)',
        'glow-cyan': '0 0 20px rgba(0, 217, 255, 0.3)',
      },
    },
  },
  plugins: [],
};

export default config;