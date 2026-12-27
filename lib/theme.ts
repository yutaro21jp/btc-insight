export const themeKey = 'btc-insight-theme'

// Restore an explicit choice before paint. With no override, CSS follows the OS.
export const themeScript = `try {
  const mode = localStorage.getItem('${themeKey}');
  if (mode === 'light' || mode === 'dark') document.documentElement.dataset.theme = mode;
} catch {}`

export function applyTheme(mode: string | null) {
  if (mode === 'light' || mode === 'dark') document.documentElement.dataset.theme = mode
  else delete document.documentElement.dataset.theme
}
