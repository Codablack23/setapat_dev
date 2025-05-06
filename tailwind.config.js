/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      colors:{
        "bg-primary":"#ffcc00",
        "error":"#FC0101",
        "primary":"#ffcc00",
        "inactive":"#A8A8A8",
        "setapat-black":"#333333",
        "setapat-gray":"#E3E3E3"
      },
      text:{
        "text-wrap": 'text-wrap'
      }
    },
  },
  plugins: [],
}
