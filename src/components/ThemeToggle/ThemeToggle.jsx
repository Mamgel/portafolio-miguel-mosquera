import { Moon, Sun } from 'lucide-react'
import './ThemeToggle.css'

export default function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === 'dark'
  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={onToggle}
      aria-pressed={isDark}
      aria-label={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
      title={isDark ? 'Modo claro' : 'Modo oscuro'}
    >
      <Sun size={16} className="theme-toggle__icon theme-toggle__icon--sun" aria-hidden="true" />
      <Moon size={16} className="theme-toggle__icon theme-toggle__icon--moon" aria-hidden="true" />
    </button>
  )
}
