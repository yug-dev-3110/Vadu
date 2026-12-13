import { motion } from 'motion/react'

export function LoopArrowDoodle({ className = '', delay = 0.2 }) {
  return (
    <motion.svg
      viewBox="0 0 180 120"
      fill="none"
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0.85 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ type: 'spring', stiffness: 220, damping: 20, delay }}
      className={`pointer-events-none select-none ${className}`}
    >
      <motion.g
        animate={{ y: [0, -5, 0], rotate: [0, 1.5, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M 10 100 C 48 112, 102 98, 105 56 C 107 20, 62 12, 60 44 C 58 80, 134 106, 158 20"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="9 8"
        />
        <path
          d="M 143 29 L 159 16 L 169 33"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </motion.g>
    </motion.svg>
  )
}

export function ZigZagStairDoodle({ className = '', delay = 0.15 }) {
  return (
    <motion.svg
      viewBox="0 0 96 108"
      fill="none"
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0.85 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ type: 'spring', stiffness: 220, damping: 20, delay }}
      className={`pointer-events-none select-none ${className}`}
    >
      <motion.path
        d="M 10 95 L 28 92 Q 36 91 35 83 L 33 63 Q 32 55 40 54 L 56 51 Q 64 50 63 42 L 61 24 Q 60 16 68 15 L 82 12 L 80 4"
        stroke="currentColor"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease: 'easeOut', delay }}
      />
    </motion.svg>
  )
}

export function SparkleDoodle({ className = '', delay = 0.25 }) {
  return (
    <motion.svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0.6 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ type: 'spring', stiffness: 300, damping: 18, delay }}
      className={`pointer-events-none select-none ${className}`}
    >
      <motion.path
        d="M 20 3 C 21.5 14 26 18.5 37 20 C 26 21.5 21.5 26 20 37 C 18.5 26 14 21.5 3 20 C 14 18.5 18.5 14 20 3 Z"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        animate={{ rotate: [0, 10, -8, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />
    </motion.svg>
  )
}

export function MarkerUnderlineDoodle({ className = '', delay = 0.35 }) {
  return (
    <motion.svg
      viewBox="0 0 260 24"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <motion.path
        d="M 4 17 Q 76 5, 148 13 T 256 9"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: 'easeOut', delay }}
      />
    </motion.svg>
  )
}

export function CrownDoodle({ className = '', delay = 0.25 }) {
  return (
    <motion.svg
      viewBox="0 0 48 34"
      fill="none"
      aria-hidden="true"
      initial={{ opacity: 0, y: 6, scale: 0.8 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ type: 'spring', stiffness: 320, damping: 18, delay }}
      className={`pointer-events-none select-none ${className}`}
    >
      <motion.path
        d="M 6 28 L 4 10 L 15 18 L 24 5 L 33 18 L 44 10 L 42 28 Z"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        animate={{ y: [0, -2.5, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      />
    </motion.svg>
  )
}

export function BurstRaysDoodle({ className = '', delay = 0.2 }) {
  return (
    <motion.svg
      viewBox="0 0 42 42"
      fill="none"
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ type: 'spring', stiffness: 340, damping: 16, delay }}
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M 28 34 L 22 22 M 18 36 L 6 32 M 34 24 L 36 10"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </motion.svg>
  )
}
