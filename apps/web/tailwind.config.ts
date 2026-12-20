import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        portal: {
          bg: 'var(--portal-bg)',
          surface: 'var(--portal-surface)',
          'surface-alt': 'var(--portal-surface-alt)',
          text: 'var(--portal-text)',
          muted: 'var(--portal-muted)',
          heading: 'var(--portal-heading)',
          primary: 'var(--portal-primary)',
          'primary-hover': 'var(--portal-primary-hover)',
          'primary-fg': 'var(--portal-primary-fg)',
          accent: 'var(--portal-accent)',
          border: 'var(--portal-border)',
        },
      },
    },
  },
  plugins: [],
};

export default config;
