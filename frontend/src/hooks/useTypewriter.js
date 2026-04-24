import { useState, useEffect } from 'react'

export function useTypewriter(text, enabled = true, speed = 10) {
  const [index, setIndex] = useState(enabled ? 0 : text.length)

  useEffect(() => {
    setIndex(enabled ? 0 : text.length)
  }, [text, enabled])

  useEffect(() => {
    if (!enabled || index >= text.length) return
    const id = setTimeout(() => setIndex(i => i + 1), speed)
    return () => clearTimeout(id)
  }, [index, text, enabled, speed])

  return {
    displayed: text.slice(0, index),
    done: index >= text.length,
  }
}
