import { motion } from 'framer-motion'
import Header from './components/Header'
import MessageList from './components/MessageList'
import InputBar from './components/InputBar'
import { useChat } from './hooks/useChat'

export default function App() {
  const { messages, loading, online, freshIndex, send, clear } = useChat()
  return (
    <motion.div
      className="shell"
      initial={{ opacity:0, y:22, scale:.98 }}
      animate={{ opacity:1, y:0, scale:1 }}
      transition={{ duration:.55, ease:[.16,1,.3,1] }}
    >
      <Header online={online} isTyping={loading} onClear={clear} />
      <MessageList messages={messages} loading={loading} freshIndex={freshIndex} onSend={send} />
      <InputBar onSend={send} loading={loading} />
    </motion.div>
  )
}
