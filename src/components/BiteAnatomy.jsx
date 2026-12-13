import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'motion/react'
import { Play, RotateCcw } from 'lucide-react'

const CALLOUTS = [
  {
    id: 'pav',
    emoji: '🧈',
    title: 'Pillowy Buttered Pav',
    description: 'Soft, lightly toasted & warm.',
    badgeBg: 'bg-butter',
    delay: 0.45,
  },
  {
    id: 'lasun',
    emoji: '🧄',
    title: 'Fiery Dry Lasun Chutney',
    description: 'Our secret garlic-red-chilli crunch.',
    badgeBg: 'bg-rose-100',
    delay: 0.65,
  },
  {
    id: 'mirchi',
    emoji: '🌶️',
    title: 'Salted Fried Mirchi',
    description: 'That iconic street-side spicy kick.',
    badgeBg: 'bg-emerald-100',
    delay: 0.9,
  },
  {
    id: 'chai',
    emoji: '☕',
    title: 'Adrak Elaichi Chai',
    description: 'Brewed fresh to pair with every bite.',
    badgeBg: 'bg-butter',
    delay: 1.15,
  },
]

export default function BiteAnatomy() {
  const sectionRef = useRef(null)
  const videoRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.25 })

  const [isPlaying, setIsPlaying] = useState(false)
  const [hasEnded, setHasEnded] = useState(false)
  const [needsManualPlay, setNeedsManualPlay] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!isInView || !video) return

    const playPromise = video.play()
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        setNeedsManualPlay(true)
      })
    }
  }, [isInView])

  const handleReplay = () => {
    const video = videoRef.current
    if (!video) return
    video.currentTime = 0
    setHasEnded(false)
    setNeedsManualPlay(false)
    const playPromise = video.play()
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        setNeedsManualPlay(true)
      })
    }
  }

  return (
    <section
      id="the-bite"
      ref={sectionRef}
      className="relative w-full min-h-[620px] sm:min-h-[700px] lg:min-h-[780px] overflow-hidden bg-chai flex flex-col justify-between"
    >
      {/* Full-Section Background Video */}
      <video
        ref={videoRef}
        src="/images/vadapav-chai-video.mp4"
        muted
        playsInline
        preload="auto"
        onPlay={() => {
          setIsPlaying(true)
          setHasEnded(false)
          setNeedsManualPlay(false)
        }}
        onPause={() => setIsPlaying(false)}
        onEnded={() => {
          setIsPlaying(false)
          setHasEnded(true)
        }}
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Top & Bottom Edge Scrims (Center Stays Completely Clear) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-chai/80 via-transparent to-chai/85"
      />

      {/* Top Header + Controls */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 pt-10 sm:pt-14 flex flex-col items-center text-center">
        <div className="w-full flex items-center justify-center relative">
          <span className="inline-flex items-center gap-2 rounded-full bg-butter/95 border border-golden/50 px-4 py-1 text-xs sm:text-sm font-bold text-chai uppercase tracking-wider shadow-sm">
            <span
              className={`h-2 w-2 rounded-full ${
                isPlaying ? 'bg-chilli animate-pulse' : 'bg-chutney'
              }`}
              aria-hidden="true"
            />
            <span>
              {hasEnded ? 'Freshly Plated ✨' : 'Crafted Layer by Layer'}
            </span>
          </span>

          {(hasEnded || needsManualPlay) && (
            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleReplay}
              className="sm:absolute sm:right-0 ml-2 inline-flex items-center gap-1.5 rounded-full bg-cream/95 hover:bg-white border border-chai/15 px-3.5 py-1.5 text-xs font-extrabold text-chai shadow-md cursor-pointer transition-colors"
            >
              {needsManualPlay ? (
                <>
                  <Play className="h-3.5 w-3.5 text-chilli fill-chilli" />
                  <span>Play</span>
                </>
              ) : (
                <>
                  <RotateCcw className="h-3.5 w-3.5 text-chilli" />
                  <span>Replay</span>
                </>
              )}
            </motion.button>
          )}
        </div>

        <h2 className="mt-3 font-display text-3xl sm:text-5xl md:text-6xl font-extrabold text-cream drop-shadow-sm">
          Anatomy of the Perfect Bite
        </h2>
        <p className="mt-2 max-w-xl text-sm sm:text-base md:text-lg text-butter/90 drop-shadow-xs">
          Vada pav plated from the left, steaming cutting chai from the right —
          crafted fresh on every tray.
        </p>
      </div>

      {/* Clear Middle Window for the Tray & Plating Motion */}
      <div className="relative z-10 h-48 sm:h-64 lg:h-72 pointer-events-none" />

      {/* Bottom Floating Glassmorphic Ingredient Strip */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 pb-8 sm:pb-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {CALLOUTS.map((callout) => (
            <motion.div
              key={callout.id}
              initial={{ opacity: 0, y: 24, scale: 0.94 }}
              animate={
                isInView
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0, y: 24, scale: 0.94 }
              }
              transition={{
                type: 'spring',
                stiffness: 250,
                damping: 20,
                delay: callout.delay,
              }}
              whileHover={{ y: -4 }}
              className="rounded-2xl sm:rounded-3xl bg-cream/92 backdrop-blur-md border border-white/60 p-3.5 sm:p-4 shadow-lg"
            >
              <div className="flex items-center gap-2.5">
                <span
                  className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-lg ${callout.badgeBg}`}
                  aria-hidden="true"
                >
                  {callout.emoji}
                </span>
                <h3 className="font-display text-base sm:text-lg font-extrabold text-chai leading-tight">
                  {callout.title}
                </h3>
              </div>
              <p className="mt-1.5 text-xs sm:text-sm text-chai/80 leading-snug">
                {callout.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
