import type { Config } from 'tailwindcss'
import colors from 'tailwindcss/colors'
import plugin from 'tailwindcss/plugin'

// Light and dark values are paired so utilities and CSS modules share the same palette.
const palette = {
  canvas: [colors.white, '#14171b'],
  surface: [colors.white, '#1d2127'],
  panel: [colors.gray[50], '#1c2026'],
  inset: [colors.gray[100], '#22272e'],
  line: [colors.gray[200], '#373d45'],
  control: ['#858d99', '#818b99'],
  heading: [colors.gray[900], '#f4f5f7'],
  ink: [colors.gray[800], '#e0e3e8'],
  secondary: [colors.gray[700], '#cdd2da'],
  muted: [colors.gray[600], '#adb6c3'],
  accent: [colors.amber[800], '#ffb456'],
  emphasis: [colors.amber[900], '#ffcc89'],
  tint: [colors.amber[50], '#30261d'],
  highlight: [colors.amber[100], '#473221'],
  'accent-line': [colors.amber[200], '#684827'],
  'heading-rule': [colors.amber[400], '#ac722e'],
  link: [colors.blue[800], '#92c6fe'],
  'link-rule': [colors.blue[300], '#52789e'],
}

const entries = Object.entries(palette)
function themeValues(mode: 'light' | 'dark') {
  return {
    colorScheme: mode,
    ...Object.fromEntries(
      entries.map(([name, values]) => ['--' + name, values[mode === 'dark' ? 1 : 0]])
    ),
  }
}

const config: Config = {
  content: ['./components/**/*.{ts,tsx}', './app/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: Object.fromEntries(entries.map(([name]) => [name, 'var(--' + name + ')'])),
      borderColor: { DEFAULT: 'var(--line)' },
    },
  },
  plugins: [
    plugin(({ addBase }) => {
      const dark = themeValues('dark')
      addBase({
        ':root': themeValues('light'),
        ':root[data-theme="dark"]': dark,
        '@media (prefers-color-scheme: dark)': { ':root:not([data-theme="light"])': dark },
      })
    }),
  ],
}
export default config
