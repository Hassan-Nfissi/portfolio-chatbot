import { useState, useEffect } from 'react'
import { sendMessage, healthCheck } from '../api/chat'

const STORAGE_KEY = 'hn_chat_history'

export function useChat() {
  const [messages, setMessages] = useState(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [] }
    catch { return [] }
  })
  const [loading, setLoading] = useState(false)
  const [online, setOnline] = useState(null)
  const [freshIndex, setFreshIndex] = useState(-1)

  useEffect(() => {
    healthCheck().then(setOnline).catch(() => setOnline(false))
  }, [])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-60)))
  }, [messages])

  const send = async (text) => {
    const content = text.trim()
    if (!content || loading) return

    const history = messages.map(({ role, content }) => ({ role, content }))

    setMessages(prev => [...prev, { id: Date.now(), role: 'user', content }])
    setLoading(true)

    try {
      const data = await sendMessage(content, history.slice(-12))
      setMessages(prev => {
        const next = [...prev, { id: Date.now() + 1, role: 'assistant', content: data.reply, fresh: true }]
        setFreshIndex(next.length - 1)
        return next
      })
    } catch {
      setMessages(prev => [
        ...prev,
        { id: Date.now() + 1, role: 'assistant', content: "Can't reach the server right now. Please try again.", fresh: false, error: true },
      ])
    } finally {
      setLoading(false)
    }
  }

  const clear = () => {
    setMessages([])
    setFreshIndex(-1)
    localStorage.removeItem(STORAGE_KEY)
  }

  return { messages, loading, online, freshIndex, send, clear }
}
