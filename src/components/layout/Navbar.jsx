import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Moon, Sun, Menu, X, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { useTheme } from '../../context/ThemeContext'
import { useAuth } from '../../context/AuthContext'
import { Button } from '../ui/Button'

export function Navbar() {
  const { toggleTheme, isDark } = useTheme()
  const { isAuthenticated, signOut } = useAuth()
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)
  const isLanding = location.pathname === '/'

  const links = isAuthenticated
    ? [
        { to: '/dashboard', label: 'Dashboard' },
        { to: '/builder', label: 'Builder' },
        { to: '/templates', label: 'Templates' },
        { to: '/career-analysis', label: 'Career AI' },
        { to: '/export', label: 'Export' },
      ]
    : [
        { to: '/templates', label: 'Templates' },
        { to: '/login', label: 'Login' },
      ]

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className={`fixed top-0 left-0 right-0 z-50 ${isLanding ? 'bg-transparent' : 'glass border-b border-slate-200/50 dark:border-slate-800/50'}`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-display font-bold text-lg">
          <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </span>
          <span className="gradient-text">FutureCV AI</span>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={`text-sm font-medium transition-colors hover:text-cyan-500 ${
                location.pathname === l.to ? 'text-cyan-500' : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            className="p-2 rounded-lg glass hover:bg-white/80 dark:hover:bg-slate-800/80"
            aria-label="Toggle theme"
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          {isAuthenticated ? (
            <Button variant="ghost" className="hidden sm:inline-flex text-sm" onClick={signOut}>
              Sign out
            </Button>
          ) : (
            <Link to="/signup" className="hidden sm:block">
              <Button className="text-sm py-2 px-4">Get Started</Button>
            </Link>
          )}

          <button
            type="button"
            className="md:hidden p-2 rounded-lg glass"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="md:hidden glass border-t border-slate-200/50 dark:border-slate-800/50 px-4 py-4 flex flex-col gap-3"
        >
          {links.map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setMobileOpen(false)} className="py-2 font-medium">
              {l.label}
            </Link>
          ))}
        </motion.div>
      )}
    </motion.header>
  )
}
