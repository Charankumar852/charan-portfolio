
import { Sun, Moon } from 'lucide-react'
import useTheme from '../hooks/useTheme'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <button
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      className="p-2.5 rounded-xl border border-[var(--border-color)]
        hover:bg-[var(--accent)] hover:text-white transition-all duration-300"
    >
      {theme === 'dark' ? (
        <Sun size={19} />
      ) : (
        <Moon size={19} />
      )}
    </button>
  )
}
