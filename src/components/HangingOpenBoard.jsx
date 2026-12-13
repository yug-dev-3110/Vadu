import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { evaluateShopStatus, loadShopControl } from '../utils/shopStatus'

function MetalChain({ className = '' }) {
  return (
    <svg
      viewBox="0 0 18 46"
      fill="none"
      aria-hidden="true"
      className={`h-10 w-4 shrink-0 drop-shadow-xs ${className}`}
    >
      {/* Top mounting bracket pin */}
      <circle cx="9" cy="3" r="3" fill="#3B2314" />
      <circle cx="9" cy="3" r="1.4" fill="#D97706" />

      {/* Alternating chain links */}
      <rect
        x="5"
        y="5"
        width="8"
        height="13"
        rx="4"
        stroke="#4B5563"
        strokeWidth="2.6"
      />
      <rect
        x="5.5"
        y="5.5"
        width="7"
        height="12"
        rx="3.5"
        stroke="#9CA3AF"
        strokeWidth="0.9"
      />

      <line
        x1="9"
        y1="15"
        x2="9"
        y2="24"
        stroke="#374151"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <line
        x1="9"
        y1="15.5"
        x2="9"
        y2="23.5"
        stroke="#D1D5DB"
        strokeWidth="1"
        strokeLinecap="round"
      />

      <rect
        x="5"
        y="22"
        width="8"
        height="13"
        rx="4"
        stroke="#4B5563"
        strokeWidth="2.6"
      />
      <rect
        x="5.5"
        y="22.5"
        width="7"
        height="12"
        rx="3.5"
        stroke="#9CA3AF"
        strokeWidth="0.9"
      />

      <line
        x1="9"
        y1="32"
        x2="9"
        y2="42"
        stroke="#374151"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <line
        x1="9"
        y1="32.5"
        x2="9"
        y2="41.5"
        stroke="#D1D5DB"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </svg>
  )
}

export default function HangingOpenBoard({
  isOpen: propIsOpen,
  isManualClosed: propIsManualClosed = false,
  className = '',
}) {
  const [fallbackStatus, setFallbackStatus] = useState(() =>
    evaluateShopStatus(loadShopControl()),
  )
  const [swingImpulse, setSwingImpulse] = useState(0)

  const hasControlledProps = typeof propIsOpen === 'boolean'
  const isOpen = hasControlledProps ? propIsOpen : fallbackStatus.isOpen
  const isManualClosed = hasControlledProps
    ? propIsManualClosed
    : fallbackStatus.isManualClosed

  useEffect(() => {
    if (hasControlledProps) return undefined

    const timer = setInterval(() => {
      setFallbackStatus(evaluateShopStatus(loadShopControl()))
    }, 30_000)
    return () => clearInterval(timer)
  }, [hasControlledProps])

  const handleTapBoard = () => {
    setSwingImpulse((prev) => (prev <= 0 ? 7 : -7))
  }

  const closedSubtext = isManualClosed
    ? 'Closed Temporarily by Owner'
    : 'Opens Daily at 10 AM'

  return (
    <div className={`select-none ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: -18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 18, delay: 0.25 }}
        className="flex flex-col items-center"
      >
        {/* Gentle ambient breeze oscillation from ceiling */}
        <motion.div
          animate={{ rotate: [-1.4, 1.4, -1.4] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: 'top center' }}
        >
          {/* Interactive tap / hover pendulum swing */}
          <motion.button
            type="button"
            onClick={handleTapBoard}
            aria-label={
              isOpen
                ? 'Vadu shop is currently open, 10 AM to 11 PM. Click to swing signboard.'
                : 'Vadu shop is currently closed, opens daily at 10 AM. Click to swing signboard.'
            }
            animate={{ rotate: swingImpulse }}
            onAnimationComplete={() => {
              if (swingImpulse !== 0) {
                setSwingImpulse(0)
              }
            }}
            whileHover={{ rotate: 3.5 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 170, damping: 8 }}
            style={{ transformOrigin: 'top center' }}
            className="group relative flex flex-col items-center cursor-pointer focus:outline-none"
          >
            {/* Hanging Metal Chains Aligned Directly to Brass Eyelets (38/240 & 202/240) */}
            <div className="relative w-[216px] sm:w-[236px] h-10">
              <MetalChain className="absolute top-0 left-[15.833%] -translate-x-1/2" />
              <MetalChain className="absolute top-0 right-[15.833%] translate-x-1/2" />
            </div>

            {/* Rough-Hewn Wooden Board */}
            <div className="relative -mt-3 w-[216px] sm:w-[236px] drop-shadow-[0_10px_18px_rgba(59,35,20,0.28)]">
              <svg
                viewBox="0 0 240 88"
                fill="none"
                aria-hidden="true"
                className="w-full h-auto"
              >
                <defs>
                  <linearGradient id="woodBase" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#8A562C" />
                    <stop offset="48%" stopColor="#724320" />
                    <stop offset="100%" stopColor="#583115" />
                  </linearGradient>

                  <linearGradient id="woodRim" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#46250E" />
                    <stop offset="100%" stopColor="#2F1707" />
                  </linearGradient>

                  <filter
                    id="roughWoodGrain"
                    x="0%"
                    y="0%"
                    width="100%"
                    height="100%"
                  >
                    <feTurbulence
                      type="fractalNoise"
                      baseFrequency="0.045 0.38"
                      numOctaves="3"
                      seed="7"
                      result="noise"
                    />
                    <feColorMatrix
                      type="matrix"
                      values="0.3 0 0 0 0.12  0.2 0 0 0 0.06  0.1 0 0 0 0.02  0 0 0 0.35 0"
                    />
                  </filter>

                  <clipPath id="roughPlankClip">
                    <path d="M 14 5 L 72 4 L 78 8 L 85 4 L 164 5 L 171 8 L 178 4 L 227 6 L 234 15 L 231 37 L 235 44 L 232 69 L 224 78 L 184 79 L 178 75 L 171 79 L 58 78 L 52 74 L 46 78 L 13 77 L 5 67 L 8 42 L 4 35 L 7 14 Z" />
                  </clipPath>
                </defs>

                {/* 3D Bottom Slab Thickness Shadow (Rough Edge) */}
                <path
                  d="M 13 11 L 227 11 L 235 20 L 233 74 L 224 84 L 178 85 L 171 81 L 165 85 L 58 84 L 52 80 L 46 84 L 13 83 L 5 72 L 7 19 Z"
                  fill="url(#woodRim)"
                />

                {/* Rough-Cut Front Wooden Plank */}
                <g clipPath="url(#roughPlankClip)">
                  <rect
                    x="0"
                    y="0"
                    width="240"
                    height="88"
                    fill="url(#woodBase)"
                  />

                  {/* Subtle Fractal Wood Grain Noise */}
                  <rect
                    x="0"
                    y="0"
                    width="240"
                    height="88"
                    filter="url(#roughWoodGrain)"
                    opacity="0.55"
                  />

                  {/* Hand-Carved Wood Grain Grooves & Knots */}
                  <path
                    d="M 4 21 Q 62 17, 134 22 T 236 19"
                    stroke="#46250E"
                    strokeWidth="1.5"
                    opacity="0.55"
                  />
                  <path
                    d="M 5 39 Q 78 43, 146 37 T 235 41"
                    stroke="#3D1F0B"
                    strokeWidth="1.8"
                    opacity="0.5"
                  />
                  <path
                    d="M 6 61 Q 85 57, 165 63 T 234 59"
                    stroke="#46250E"
                    strokeWidth="1.4"
                    opacity="0.55"
                  />
                  {/* Wood knot */}
                  <ellipse
                    cx="44"
                    cy="50"
                    rx="11"
                    ry="4.5"
                    stroke="#3D1F0B"
                    strokeWidth="1.2"
                    opacity="0.45"
                  />
                  <ellipse
                    cx="196"
                    cy="28"
                    rx="9"
                    ry="3.5"
                    stroke="#3D1F0B"
                    strokeWidth="1.2"
                    opacity="0.4"
                  />

                  {/* Top sunlit splinter edge highlight */}
                  <path
                    d="M 14 6 L 72 5 L 78 9 L 85 5 L 164 6 L 171 9 L 178 5 L 227 7"
                    stroke="#B67B46"
                    strokeWidth="1.5"
                    opacity="0.65"
                  />
                </g>

                {/* Crisp Outer Rough Plank Outline */}
                <path
                  d="M 14 5 L 72 4 L 78 8 L 85 4 L 164 5 L 171 8 L 178 4 L 227 6 L 234 15 L 231 37 L 235 44 L 232 69 L 224 78 L 184 79 L 178 75 L 171 79 L 58 78 L 52 74 L 46 78 L 13 77 L 5 67 L 8 42 L 4 35 L 7 14 Z"
                  stroke="#3B2314"
                  strokeWidth="2"
                />

                {/* Brass Hanging Eyelets (Top Left & Right) */}
                <circle cx="38" cy="12" r="4.5" fill="#2F1707" />
                <circle
                  cx="38"
                  cy="12"
                  r="3.2"
                  stroke="#F59E0B"
                  strokeWidth="1.8"
                />
                <circle cx="202" cy="12" r="4.5" fill="#2F1707" />
                <circle
                  cx="202"
                  cy="12"
                  r="3.2"
                  stroke="#F59E0B"
                  strokeWidth="1.8"
                />
              </svg>

              {/* Sign Text Overlay */}
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center pb-1.5 px-5">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5">
                    {isOpen && (
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    )}
                    <span
                      className={`relative inline-flex h-2.5 w-2.5 rounded-full ${
                        isOpen
                          ? 'bg-emerald-400 shadow-[0_0_8px_#34D399]'
                          : 'bg-rose-500 shadow-[0_0_8px_#F43F5E]'
                      }`}
                    />
                  </span>

                  <span className="font-display text-lg sm:text-xl font-extrabold tracking-wide text-cream drop-shadow-[0_2px_2px_rgba(30,14,5,0.85)]">
                    {isOpen ? "WE'RE OPEN!" : 'CLOSED NOW'}
                  </span>
                </div>

                <span className="mt-0.5 text-[10px] sm:text-[11px] font-bold tracking-wider uppercase text-butter/90 drop-shadow-[0_1px_1px_rgba(30,14,5,0.85)]">
                  {isOpen ? '10 AM – 11 PM · Freshly Frying' : closedSubtext}
                </span>
              </div>
            </div>
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
  )
}
