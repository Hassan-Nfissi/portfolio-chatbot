import { motion } from 'framer-motion'

const S = { stroke:'#e8530a', strokeWidth:'2', strokeLinecap:'round', strokeLinejoin:'round', fill:'none' }

const draw = (delay, dur = 0.48) => ({
  initial: { pathLength: 0, opacity: 0 },
  animate: { pathLength: 1, opacity: 1 },
  transition: {
    pathLength: { duration: dur, delay, ease: [0.37, 0, 0.63, 1] },
    opacity:    { duration: 0.01, delay },
  },
})

export default function Logo({ isTyping }) {
  return (
    <div className={`logo-wrap ${isTyping ? 'typing' : ''}`}>
      <svg width="46" height="46" viewBox="0 0 46 46" fill="none">
        {/* outer lozenge */}
        <motion.path d="M23 2 L44 23 L23 44 L2 23 Z" {...S} strokeWidth="1.5" {...draw(0, 1.0)} />
        {/* inner lozenge */}
        <motion.path d="M23 9 L37 23 L23 37 L9 23 Z" {...S} strokeWidth="0.6" opacity={0.3} {...draw(0.3, 1.0)} />

        {/* H */}
        <motion.path d="M13 15 L13 31" {...S} {...draw(1.05)} />
        <motion.path d="M13 23 L21 23" {...S} {...draw(1.25)} />
        <motion.path d="M21 15 L21 31" {...S} {...draw(1.05)} />

        {/* N */}
        <motion.path d="M25 31 L25 15" {...S} {...draw(1.45)} />
        <motion.path d="M25 15 L33 31" {...S} {...draw(1.65)} />
        <motion.path d="M33 15 L33 31" {...S} {...draw(1.45)} />
      </svg>
    </div>
  )
}
