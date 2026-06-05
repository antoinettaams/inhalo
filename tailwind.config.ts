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
        primary: '#2B9E6E',
        'primary-dark': '#1E7A53',
        'primary-light': '#E8F7F1',
        cream: '#FAFAF5',
        'cream-dark': '#F0EFE8',
        charcoal: '#1A1A1A',
        accent: '#E8C547',
      },
      fontFamily: {
        sans: ['"DM Sans"', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
      animation: {
        marquee: 'marquee 30s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-33.333%)' },
        },
      },
    },
  },
  plugins: [],
}
export default config
