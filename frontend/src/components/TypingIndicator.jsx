import { motion } from 'framer-motion'

export default function TypingIndicator() {
  return (
    <motion.div className="msg-row assistant"
      initial={{ opacity:0, x:-10 }} animate={{ opacity:1, x:0 }}
      exit={{ opacity:0 }} transition={{ duration:.2 }}
    >
      <span className="msg-sig">HN.</span>
      <div className="msg-body">
        <div className="typing-editorial">
          <motion.span
            style={{ fontFamily:"var(--serif)", fontStyle:'italic', fontSize:'13px', color:'var(--dust)' }}
            animate={{ opacity:[.4,1,.4] }}
            transition={{ duration:1.4, repeat:Infinity, ease:'easeInOut' }}
          >
            writing
          </motion.span>
          {[0,1,2].map(i => (
            <motion.span key={i}
              style={{ color:'var(--orange)', marginLeft:'1px', fontFamily:'var(--serif)', fontSize:'15px' }}
              animate={{ opacity:[0,1,0] }}
              transition={{ duration:1.2, repeat:Infinity, delay:i*.25, ease:'easeInOut' }}
            >·</motion.span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
