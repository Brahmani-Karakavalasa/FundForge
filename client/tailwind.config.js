/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg: {
          dark: '#020617',
          surface: '#0B1220',
          surfaceHover: '#1E293B',
          card: 'rgba(11, 18, 32, 0.75)',
        },
        accent: {
          blue: '#3B82F6',
          purple: '#8B5CF6',
          gradientStart: '#2563EB',
          gradientEnd: '#7C3AED',
        },
        status: {
          success: '#10B981',
          warning: '#F59E0B',
          danger: '#EF4444',
        },
        txt: {
          primary: '#F8FAFC',
          secondary: '#CBD5E1',
          muted: '#64748B',
        },
        borderSubtle: 'rgba(255, 255, 255, 0.08)',
      },
      borderRadius: {
        'card': '18px',
        'btn': '14px',
        'input': '14px',
        'dialog': '20px',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.4)',
        'glow-blue': '0 0 25px -5px rgba(59, 130, 246, 0.4)',
        'glow-purple': '0 0 25px -5px rgba(139, 92, 246, 0.4)',
      },
    },
  },
  plugins: [],
}
