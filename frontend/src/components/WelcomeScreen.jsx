import { motion } from 'framer-motion'

const CHIPS = [
  'What projects did you build?',
  'What\'s your tech stack?',
  'Are you open to work?',
  'Tell me about your education',
  'What\'s your experience?',
  'How can I contact you?',
]

const container = { hidden:{}, show:{ transition:{ staggerChildren:.09 } } }
const item = { hidden:{opacity:0,y:18}, show:{opacity:1,y:0,transition:{duration:.45,ease:[.16,1,.3,1]}} }

export default function WelcomeScreen({ onSend }) {
  return (
    <motion.div className="welcome" variants={container} initial="hidden" animate="show">

      <motion.div variants={item} className="welcome-diamond">
        <motion.svg
          width="44" height="44" viewBox="0 0 44 44" fill="none"
          animate={{ rotate: 360 }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
        >
          <path d="M22 3 L41 22 L22 41 L3 22 Z" stroke="#e8530a" strokeWidth="1.5" fill="none"/>
          <path d="M22 10 L34 22 L22 34 L10 22 Z" stroke="#e8530a" strokeWidth="0.8" fill="none" opacity="0.4"/>
          <circle cx="22" cy="22" r="2.5" fill="#e8530a" opacity="0.6"/>
        </motion.svg>
      </motion.div>

      <motion.h2 className="welcome-headline" variants={item}>
        Ask me anything<br /><em>about Hassan.</em>
      </motion.h2>

      <motion.p className="welcome-sub" variants={item}>
        Software engineer, builder, and problem-solver<br />based in Rabat, Morocco.
      </motion.p>

      <motion.div className="welcome-divider" variants={item} />

      <motion.div className="chips" variants={item}>
        {CHIPS.map(c => (
          <motion.button
            key={c}
            className="chip"
            onClick={() => onSend(c)}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            {c}
          </motion.button>
        ))}
      </motion.div>
    </motion.div>
  )
}
