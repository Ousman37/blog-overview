import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class', // Remove the array brackets, just use string
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#EFF6FF',
          100: '#DBEAFE',
          200: '#BFDBFE',
          300: '#93C5FD',
          400: '#60A5FA',
          500: '#3B82F6',
          600: '#2563EB', // primary
          700: '#1D4ED8',
          800: '#1E40AF',
          900: '#1E3A8A',
        },
        accent: '#10B981',
        surface: {
          soft:   '#F3F6FB',
          DEFAULT:'#FFFFFF',
          dark:   '#0B1020',
          darker: '#12172A',
        },
        ink: {
          DEFAULT: '#0B1220',
          dim:     '#4B5563',
          invert:  '#E6EAF2',
        },
      },
      boxShadow: {
        card: '0 6px 24px -8px rgba(2, 6, 23, .15)',
      },
      borderRadius: {
        xl: '1rem',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':  'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}

export default config