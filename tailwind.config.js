/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#F4F8FF',
        navy: '#102A56',
        primary: '#2563EB',
        bright: '#4F8CFF',
        cyan: '#22B8CF',
        glassWhite: '#FFFFFF',
        glassBlue: '#EAF3FF',
        border: '#D6E5FA',
        text: '#172B4D',
        muted: '#64748B',
        glow: '#AFCBFF',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
