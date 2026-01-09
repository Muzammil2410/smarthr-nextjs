import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Preserve original colors exactly
        primary: {
          DEFAULT: '#F26522',
          hover: '#E55A18',
        },
        secondary: {
          DEFAULT: '#3B7080',
          hover: '#2F5F6D',
        },
        success: '#03C95A',
        info: '#1B84FF',
        warning: '#FFC107',
        danger: '#E70D0D',
      },
      fontFamily: {
        sans: ['Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
  // Disable Tailwind's preflight to preserve original styles
  corePlugins: {
    preflight: false,
  },
}

export default config

