'use client'

import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'

type Theme = 'light' | 'dark'

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>('light')

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as Theme | null
    const nextTheme = savedTheme === 'dark' || savedTheme === 'light'
      ? savedTheme
      : window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light'

    setTheme(nextTheme)
    document.documentElement.dataset.theme = nextTheme
  }, [])

  const changeTheme = (nextTheme: Theme) => {
    setTheme(nextTheme)
    document.documentElement.dataset.theme = nextTheme
    localStorage.setItem('theme', nextTheme)
  }

  return (
    <div className="theme-toggle" role="group" aria-label="Color theme">
      <button
        type="button"
        className={theme === 'light' ? 'active' : ''}
        aria-label="Use white mode"
        title="Use white mode"
        aria-pressed={theme === 'light'}
        onClick={() => changeTheme('light')}
      >
        <Sun size={15} />
        <span>White</span>
      </button>
      <button
        type="button"
        className={theme === 'dark' ? 'active' : ''}
        aria-label="Use dark mode"
        title="Use dark mode"
        aria-pressed={theme === 'dark'}
        onClick={() => changeTheme('dark')}
      >
        <Moon size={15} />
        <span>Dark</span>
      </button>
    </div>
  )
}
