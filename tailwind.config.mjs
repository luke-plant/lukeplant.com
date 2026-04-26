/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Fraunces', 'Georgia', 'serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        ink: '#111111',
        muted: '#6b6b6b',
        faint: '#999999',
        border: '#e5e5e5',
        bg: '#ffffff',
        'bg-secondary': '#f8f8f7',
      },
      typography: {
        DEFAULT: {
          css: {
            color: '#111111',
            maxWidth: '68ch',
            '--tw-prose-headings': '#111111',
            '--tw-prose-links': '#111111',
            '--tw-prose-bold': '#111111',
            '--tw-prose-code': '#111111',
            '--tw-prose-quotes': '#111111',
            '--tw-prose-hr': '#e5e5e5',
          },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};
