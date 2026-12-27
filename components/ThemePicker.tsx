'use client'

import { useEffect, useState, type RefObject } from 'react'
import { applyTheme, themeKey } from '@/lib/theme'

const choices = [
  {
    mode: 'light',
    name: 'ライト',
    icon: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
      </>
    ),
  },
  {
    mode: 'dark',
    name: 'ダーク',
    icon: <path d="M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z" />,
  },
  {
    mode: 'system',
    name: '端末に合わせる',
    icon: (
      <>
        <rect x="2" y="4" width="20" height="13" rx="2" />
        <path d="M8 21h8m-4 0v-4" />
      </>
    ),
  },
] as const

type Mode = (typeof choices)[number]['mode']

export default function ThemePicker({
  ref,
  open,
  onOpenChange,
}: {
  ref: RefObject<HTMLButtonElement | null>
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const [selected, setSelected] = useState('system')

  useEffect(() => {
    function sync(event: StorageEvent) {
      if (event.key !== themeKey && event.key !== null) return
      applyTheme(event.newValue)
      setSelected(document.documentElement.dataset.theme ?? 'system')
    }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])

  function choose(mode: Mode) {
    applyTheme(mode)
    try {
      if (mode === 'system') localStorage.removeItem(themeKey)
      else localStorage.setItem(themeKey, mode)
    } catch {
      // Storage may be disabled. The choice still applies to this page.
    }
    onOpenChange(false)
    ref.current?.focus()
  }

  return (
    <div
      className="relative mr-1 md:order-last md:mr-0 md:ml-4"
      onBlur={(event) => {
        if (open && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
          onOpenChange(false)
        }
      }}
    >
      <button
        ref={ref}
        type="button"
        title="表示モードを変更"
        aria-label="表示モードを変更"
        aria-controls="theme-options"
        aria-expanded={open}
        className="grid size-11 place-items-center rounded-full text-secondary hover:bg-tint hover:text-accent aria-expanded:bg-tint aria-expanded:text-accent focus-visible:outline-offset-0"
        onClick={() => {
          setSelected(document.documentElement.dataset.theme ?? 'system')
          onOpenChange(!open)
        }}
      >
        <svg
          aria-hidden="true"
          className="size-[21px]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor" stroke="none" />
        </svg>
      </button>
      <div
        id="theme-options"
        role="group"
        aria-label="表示モード"
        hidden={!open}
        className="absolute right-0 top-full z-40 mt-2 w-52 rounded-lg border bg-surface p-1.5 shadow-lg"
      >
        {choices.map(({ mode, name, icon }) => (
          <button
            key={mode}
            type="button"
            aria-pressed={selected === mode}
            onClick={() => choose(mode)}
            className="flex min-h-11 w-full items-center gap-3 rounded-md px-3 text-sm font-medium hover:bg-inset aria-pressed:bg-tint aria-pressed:text-emphasis"
          >
            <svg
              className="size-[18px]"
              aria-hidden="true"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            >
              {icon}
            </svg>
            {name}
            {selected === mode && (
              <span className="ml-auto font-bold" aria-hidden="true">
                ✓
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  )
}
