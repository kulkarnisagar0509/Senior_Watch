/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // SeniorWatch brand palette — expanded for depth
        primary: {
          DEFAULT: '#e4edb6',
          soft: '#eef2d6',
          muted: '#d3e0a0',
          deep: '#b9c87f',
        },
        secondary: {
          DEFAULT: '#3d6a5c',
          hover: '#2f5649',
          light: '#4f8275',
          deep: '#244640',
        },
        bg: {
          white: '#ffffff',
          light: '#f8f8f8',
          cream: '#faf9f1',
          mint: '#f3f6ea',
        },
        ink: {
          DEFAULT: '#2d2d2d',
          muted: '#555555',
          soft: '#6b6b6b',
        },
      },
      fontFamily: {
        heading: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['Manrope', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // Fluid type scale for a premium, responsive hierarchy
        display: ['clamp(2.75rem, 5.2vw, 4.75rem)', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        hero: ['clamp(2.25rem, 4.4vw, 3.75rem)', { lineHeight: '1.08', letterSpacing: '-0.02em' }],
        h2: ['clamp(1.9rem, 3.4vw, 2.75rem)', { lineHeight: '1.12', letterSpacing: '-0.02em' }],
        h3: ['clamp(1.35rem, 2vw, 1.75rem)', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        'eyebrow': ['0.78rem', { lineHeight: '1', letterSpacing: '0.18em' }],
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.75rem',
        '4xl': '2.25rem',
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(61, 106, 92, 0.15)',
        card: '0 6px 24px -8px rgba(45, 45, 45, 0.10)',
        elevated: '0 24px 60px -16px rgba(61, 106, 92, 0.28)',
        glow: '0 0 0 1px rgba(61,106,92,0.08), 0 18px 50px -12px rgba(61,106,92,0.35)',
        'inner-line': 'inset 0 -1px 0 0 rgba(61, 106, 92, 0.12)',
        cardhover: '0 30px 70px -18px rgba(61, 106, 92, 0.38)',
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #4f8275 0%, #3d6a5c 55%, #2f5649 100%)',
        'primary-gradient': 'linear-gradient(135deg, #eef2d6 0%, #e4edb6 100%)',
        'mesh-soft':
          'radial-gradient(at 12% 18%, rgba(228,237,182,0.55) 0px, transparent 50%), radial-gradient(at 85% 12%, rgba(79,130,117,0.18) 0px, transparent 45%), radial-gradient(at 75% 85%, rgba(228,237,182,0.45) 0px, transparent 45%)',
      },
      maxWidth: {
        '8xl': '88rem',
      },
      keyframes: {
        'fade-in': { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'float-slow': {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-18px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.9)', opacity: '0.7' },
          '70%,100%': { transform: 'scale(1.6)', opacity: '0' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.6s ease-out forwards',
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float-slow 9s ease-in-out infinite',
        shimmer: 'shimmer 2.5s linear infinite',
      },
    },
  },
  plugins: [],
}