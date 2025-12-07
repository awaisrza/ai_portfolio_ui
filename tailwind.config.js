/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: { 50: '#eef2ff', 500: '#2563eb', 600: '#1d4ed8' },
        luxury: { navy: '#0f172a', gold: '#d4af37', charcoal: '#111827' },
        tech: { mint: '#10b981', sky: '#38bdf8', glass: 'rgba(255,255,255,0.6)' },
      },
      boxShadow: {
        soft: '0 2px 8px rgba(15, 23, 42, 0.08)',
        card: '0 8px 24px rgba(15, 23, 42, 0.06)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'Helvetica', 'Arial'],
      },
    },
  },
  plugins: [],
}