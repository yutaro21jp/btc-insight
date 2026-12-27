import assert from 'node:assert/strict'
import { test } from 'node:test'
import { runInNewContext } from 'node:vm'
import { themeKey, themeScript } from '../lib/theme'

function initialTheme(stored: string | null, blocked = false) {
  const dataset: { theme?: string } = {}
  const localStorage = {
    getItem(key: string) {
      if (blocked) throw new Error('Storage is unavailable')
      return key === themeKey ? stored : null
    },
  }
  runInNewContext(themeScript, { document: { documentElement: { dataset } }, localStorage })
  return dataset.theme
}

test('the initial page restores an explicit light or dark preference before hydration', () => {
  assert.equal(initialTheme('light'), 'light')
  assert.equal(initialTheme('dark'), 'dark')
})

test('missing, invalid or blocked storage leaves the color choice to the device', () => {
  assert.equal(initialTheme(null), undefined)
  assert.equal(initialTheme('unknown'), undefined)
  assert.equal(initialTheme('dark', true), undefined)
})
