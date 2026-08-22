/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: 'var(--paper)',
        card: 'var(--card)',
        ink: 'var(--ink)',
        ink2: 'var(--ink-2)',
        ink3: 'var(--ink-3)',
        line: 'var(--line)',
        line2: 'var(--line-2)',
        accent: 'var(--accent)',
        accentink: 'var(--accent-ink)',
        accentsoft: 'var(--accent-soft)',
        dark: 'var(--dark)',
        darkcard: 'var(--dark-card)',
        darkline: 'var(--dark-line)',
        paperdark: 'var(--paper-on-dark)',
        muteddark: 'var(--muted-on-dark)',
        good: 'var(--good)',
        warn: 'var(--warn)',
        bad: 'var(--bad)',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        ui: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(22,19,16,.04), 0 8px 24px -12px rgba(22,19,16,.14)',
        pop: '0 2px 6px rgba(22,19,16,.06), 0 16px 40px -12px rgba(22,19,16,.22)',
        insetline: 'inset 0 0 0 1px var(--line)',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
      keyframes: {
        fadeup: { from: { opacity: '0', transform: 'translateY(8px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        fadein: { from: { opacity: '0' }, to: { opacity: '1' } },
        blink: { '0%, 100%': { opacity: '1' }, '50%': { opacity: '.25' } },
      },
      animation: {
        fadeup: 'fadeup .45s cubic-bezier(.2,.7,.2,1) both',
        fadein: 'fadein .3s ease both',
        blink: 'blink 1s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
