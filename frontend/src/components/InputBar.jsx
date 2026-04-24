import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function InputBar({ onSend, loading }) {
  const [value, setValue] = useState('')
  const ref = useRef(null)

  const resize = () => {
    const el = ref.current; if (!el) return
    el.style.height = 'auto'
    el.style.height = Math.min(el.scrollHeight, 130) + 'px'
  }

  const handleChange = e => { setValue(e.target.value); resize() }

  const submit = () => {
    const msg = value.trim(); if (!msg || loading) return
    onSend(msg); setValue('')
    if (ref.current) ref.current.style.height = 'auto'
  }

  const handleKey = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); submit() } }

  const canSend = value.trim().length > 0 && !loading

  return (
    <footer className="input-footer">
      <div className={`input-shell ${canSend ? 'active' : ''}`}>
        <div className="input-inner">
          <textarea
            ref={ref} rows={1}
            className="input-textarea"
            placeholder="Ask me about Hassan…"
            value={value}
            onChange={handleChange}
            onKeyDown={handleKey}
          />
          <motion.button
            className="send-btn"
            disabled={!canSend}
            onClick={submit}
            whileHover={canSend ? { scale:1.08 } : {}}
            whileTap={canSend ? { scale:.93 } : {}}
          >
            <ArrowRight size={15} />
          </motion.button>
        </div>
      </div>
      <p className="input-hint">↵ send · ⇧↵ new line</p>
    </footer>
  )
}
