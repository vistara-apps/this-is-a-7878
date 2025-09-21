/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(220 13% 96.5%)',
        accent: 'hsl(220 89.9% 70.8%)',
        primary: 'hsl(220 89.9% 70.8%)',
        surface: 'hsl(0 0% 100%)',
        'text-primary': 'hsl(220 8.9% 19.2%)',
        'text-secondary': 'hsl(220 8.9% 39.2%)',
      },
      borderRadius: {
        'lg': '16px',
        'md': '10px',
        'sm': '6px',
      },
      spacing: {
        'lg': '20px',
        'md': '12px',
        'sm': '8px',
      },
      boxShadow: {
        'card': '0 4px 16px hsla(220, 13%, 19%, 0.1)',
      },
      fontSize: {
        'display': ['3rem', { lineHeight: '1', fontWeight: '700' }],
        'heading1': ['1.875rem', { lineHeight: '2.25rem', fontWeight: '600' }],
        'body': ['1rem', { lineHeight: '1.75rem' }],
        'caption': ['0.875rem', { lineHeight: '1.25rem' }],
      },
      gridTemplateColumns: {
        '12': 'repeat(12, minmax(0, 1fr))',
      },
      maxWidth: {
        '6xl': '72rem',
      },
    },
  },
  plugins: [],
}