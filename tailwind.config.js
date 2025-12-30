/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#facc15', 
        'dark': '#18181b',   
        'darker': '#0a0a0a', 
        'text-light': '#e5e5e5', 
      },
    },
  },
  plugins: [],
}