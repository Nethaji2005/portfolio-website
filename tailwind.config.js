/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        slate: '#0F172A',
        panel: '#1E293B',
        sky: '#38BDF8',
        violet: '#8B5CF6',
        cyan: '#06B6D4',
        ink: '#CBD5E1',
      },
      fontFamily: {
        heading: ['Space Grotesk', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        premium: '0 24px 80px rgba(0, 0, 0, 0.45)',
        glow: '0 0 48px rgba(56, 189, 248, 0.18)',
      },
      backgroundImage: {
        'hero-radial':
          'radial-gradient(circle at 20% 20%, rgba(56, 189, 248, 0.18), transparent 30%), radial-gradient(circle at 80% 25%, rgba(139, 92, 246, 0.12), transparent 24%), radial-gradient(circle at 50% 75%, rgba(6, 182, 212, 0.08), transparent 35%)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(0, -14px, 0)' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-120%)' },
          '100%': { transform: 'translateX(120%)' },
        },
      },
      animation: {
        float: 'float 10s ease-in-out infinite',
        shimmer: 'shimmer 2.5s infinite',
      },
    },
  },
  plugins: [],
};
