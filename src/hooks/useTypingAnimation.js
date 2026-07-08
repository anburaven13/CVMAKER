import { useEffect, useState } from 'react'

export function useTypingAnimation(text, speed = 40, enabled = true) {
  const [display, setDisplay] = useState('')

  useEffect(() => {
    if (!enabled) {
      setDisplay(text)
      return
    }
    setDisplay('')
    let i = 0
    const interval = setInterval(() => {
      if (i < text.length) {
        setDisplay(text.slice(0, i + 1))
        i++
      } else {
        clearInterval(interval)
      }
    }, speed)
    return () => clearInterval(interval)
  }, [text, speed, enabled])

  return display
}
