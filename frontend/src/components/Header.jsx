import { motion } from 'framer-motion'
import { Trash2 } from 'lucide-react'
import Logo from './Logo'

export default function Header({ online, isTyping, onClear }) {
  return (
    <header className="header">
      <div className="header-left">
        <Logo isTyping={isTyping} />
        <div>
          <h1 className="header-name">Hassan Nfissi</h1>
          <p className="header-role">software · engineering · ESI Rabat</p>
        </div>
      </div>
      <div className="header-right">
        <div className="status-pill">
          <span className={`status-dot ${online === true ? 'on' : online === false ? 'off' : 'pending'}`} />
          <span className="status-label">
            {online === null ? 'connecting' : online ? 'online' : 'offline'}
          </span>
        </div>
        <motion.button
          className="icon-btn"
          onClick={onClear}
          title="Clear chat"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <Trash2 size={14} />
        </motion.button>
      </div>
    </header>
  )
}
