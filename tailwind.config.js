/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/features/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'military-green': '#1f3d2b',
        'olive': '#556b2f',
        'light-beige': '#f5f5dc',
        'paf-blue': '#0066cc',
        'paf-blue-dark': '#001f3f',
        'paf-green': '#28a745',
        'paf-orange': '#fd7e14',
        'paf-dark': '#0a0a0a',
        'paf-light': '#f8f9fa',
      },
      fontFamily: {
        sans: ['Inter', 'Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
