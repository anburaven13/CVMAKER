export function Input({ label, error, className = '', ...props }) {
  return (
    <label className="block space-y-1.5">
      {label && (
        <span className="text-sm font-medium text-slate-600 dark:text-slate-400">{label}</span>
      )}
      <input className={`input-field ${error ? 'ring-2 ring-red-500/50' : ''} ${className}`} {...props} />
      {error && <span className="text-xs text-red-500">{error}</span>}
    </label>
  )
}

export function Textarea({ label, rows = 4, className = '', ...props }) {
  return (
    <label className="block space-y-1.5">
      {label && (
        <span className="text-sm font-medium text-slate-600 dark:text-slate-400">{label}</span>
      )}
      <textarea
        rows={rows}
        className={`input-field resize-y min-h-[100px] ${className}`}
        {...props}
      />
    </label>
  )
}
