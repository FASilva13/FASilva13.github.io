import { useState } from 'react'

export function useTheme() {
  const [isLight, setIsLight] = useState(document.documentElement.dataset.theme === 'light')

  function toggleTheme() {
    const next = isLight ? 'dark' : 'light'
    document.documentElement.dataset.theme = next
    setIsLight(next === 'light')
    try {
      localStorage.setItem('portfolio-theme', next)
    } catch {
      // The current page still supports theme switching when storage is unavailable.
    }
  }

  return { isLight, toggleTheme }
}
