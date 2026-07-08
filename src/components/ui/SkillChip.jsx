import { motion } from 'framer-motion'
import { X } from 'lucide-react'

export function SkillChip({ label, onRemove, color = 'cyan' }) {
  const colors = {
    cyan: 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300 border-cyan-500/30',
    purple: 'bg-purple-500/15 text-purple-700 dark:text-purple-300 border-purple-500/30',
    pink: 'bg-pink-500/15 text-pink-700 dark:text-pink-300 border-pink-500/30',
    emerald: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
  }

  return (
    <motion.span
      layout
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0, opacity: 0 }}
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium border ${colors[color] || colors.cyan}`}
    >
      {label}
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          className="hover:opacity-70 transition-opacity"
          aria-label={`Remove ${label}`}
        >
          <X className="w-3.5 h-3.5" />
        </button>
      )}
    </motion.span>
  )
}

export function SkillInput({ value, onChange, onAdd, placeholder, color }) {
  const handleKey = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      onAdd(value.trim())
      onChange('')
    }
  }

  return (
    <div className="flex flex-wrap gap-2 items-center">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKey}
        placeholder={placeholder}
        className="flex-1 min-w-[140px] px-3 py-2 rounded-lg bg-slate-100/80 dark:bg-slate-800/80 border border-transparent focus:border-cyan-500/50 outline-none text-sm"
      />
      <button
        type="button"
        onClick={() => {
          if (value.trim()) {
            onAdd(value.trim())
            onChange('')
          }
        }}
        className="text-sm font-medium text-cyan-600 dark:text-cyan-400 hover:underline"
      >
        Add
      </button>
    </div>
  )
}
