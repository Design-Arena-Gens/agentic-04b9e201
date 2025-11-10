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
        primary: '#0066FF',
        secondary: '#00C9A7',
        accent: '#FFB800',
        dark: '#0A0E27',
        'dark-light': '#1A1F3A',
      },
    },
  },
  plugins: [],
}
export default config
