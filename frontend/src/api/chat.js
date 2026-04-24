const API = import.meta.env.VITE_API_URL || 'http://62.171.186.93:8000'

export async function sendMessage(message, history = []) {
  const res = await fetch(`${API}/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, history }),
  })
  if (!res.ok) throw new Error(`API error ${res.status}`)
  return res.json()
}

export async function healthCheck() {
  const res = await fetch(`${API}/health`)
  return res.ok
}
