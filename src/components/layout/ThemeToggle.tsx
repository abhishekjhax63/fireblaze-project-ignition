import { Moon, Sun } from 'lucide-react'
import { motion } from 'framer-motion'
import { useTheme } from '@/store/theme'
import { cn } from '@/lib/cn'

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useTheme()
  const dark = theme === 'obsidian'
  return (
    <button
      onClick={toggleTheme}
      aria-label={dark ? 'Switch to Crystal mode' : 'Switch to Obsidian mode'}
      title={dark ? 'Crystal mode' : 'Obsidian mode'}
      className={cn(
        'glass edge-light relative grid h-10 w-10 place-items-center rounded-2xl text-2 transition-colors hover:text-1',
        className,
      )}
    >
      <motion.span
        key={theme}
        initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
        animate={{ rotate: 0, opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        className="grid place-items-center"
      >
        {dark ? <Moon size={17} /> : <Sun size={17} />}
      </motion.span>
    </button>
  )
}
