import { useEffect, useState } from 'react'

/** Shows "Saved" indicator after debounced changes */
export function useAutoSaveIndicator(lastSaved) {
  const [showSaved, setShowSaved] = useState(false)

  useEffect(() => {
    if (!lastSaved) return
    setShowSaved(true)
    const t = setTimeout(() => setShowSaved(false), 2000)
    return () => clearTimeout(t)
  }, [lastSaved])

  return showSaved
}
