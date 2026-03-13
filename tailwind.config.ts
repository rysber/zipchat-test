import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'zipchat-blue': '#b6e8ff',
        'zipchat-periwinkle': '#d7e6ff',
        'zipchat-cream': '#f3efe9',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      borderRadius: {
        'btn': '32px',
        'card-lg': '28px',
        'card-md': '24px',
        'card-sm': '16px',
      },
      letterSpacing: {
        'hero': '-0.04em',
        'h2': '-0.04em',
        'title': '-0.04em',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        marquee: 'marquee 30s linear infinite',
      },
    },
  },
  plugins: [],
}

export default config
