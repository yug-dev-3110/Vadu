import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Check, Link2, Share2 } from 'lucide-react'
import {
  LoopArrowDoodle,
  SparkleDoodle,
  ZigZagStairDoodle,
} from './DoodleVectors'

const MINI_STATS = [
  { label: '🥔 100% Fresh Batata' },
  { label: '🔥 Fried to Order' },
  { label: '💛 4.9★ Foodie Love' },
]

function InstagramLogo({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

function FacebookLogo({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M13.5 22v-8.25h2.77l.42-3.22H13.5V8.48c0-.93.26-1.56 1.6-1.56h1.7V4.04A22.7 22.7 0 0 0 14.32 3.9c-2.45 0-4.13 1.5-4.13 4.25v2.38H7.4v3.22h2.79V22h3.31Z" />
    </svg>
  )
}

function WhatsAppLogo({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  )
}

async function copyTextToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      // Fallback below
    }
  }
  const textarea = document.createElement('textarea')
  textarea.value = text
  textarea.style.position = 'fixed'
  textarea.style.opacity = '0'
  document.body.appendChild(textarea)
  textarea.focus()
  textarea.select()
  let ok = false
  try {
    ok = document.execCommand('copy')
  } finally {
    document.body.removeChild(textarea)
  }
  return ok
}

export default function MascotSection() {
  const [isShareOpen, setIsShareOpen] = useState(false)
  const [copiedLabel, setCopiedLabel] = useState('')
  const shareRef = useRef(null)
  const feedbackTimerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (feedbackTimerRef.current) {
        clearTimeout(feedbackTimerRef.current)
      }
    }
  }, [])

  useEffect(() => {
    if (!isShareOpen) return undefined

    const handlePointerDown = (e) => {
      if (shareRef.current && !shareRef.current.contains(e.target)) {
        setIsShareOpen(false)
      }
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsShareOpen(false)
      }
    }

    document.addEventListener('mousedown', handlePointerDown)
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isShareOpen])

  const triggerCopiedState = (label) => {
    setCopiedLabel(label)
    if (feedbackTimerRef.current) {
      clearTimeout(feedbackTimerRef.current)
    }
    feedbackTimerRef.current = setTimeout(() => {
      setCopiedLabel('')
    }, 2200)
  }

  const getShareUrl = () =>
    typeof window !== 'undefined' ? window.location.href : 'https://vadu.food'

  const shareText =
    'Check out Vadu — Hot, Crispy Vada Pav & Kadak Masala Chai!'

  const handleShareOption = async (channel) => {
    const url = getShareUrl()

    if (channel === 'copy') {
      await copyTextToClipboard(url)
      triggerCopiedState('copy')
      return
    }

    if (channel === 'instagram') {
      await copyTextToClipboard(url)
      triggerCopiedState('instagram')
      window.open('https://www.instagram.com/', '_blank', 'noopener,noreferrer')
      return
    }

    if (channel === 'facebook') {
      const fbUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`
      window.open(fbUrl, '_blank', 'noopener,noreferrer')
      setIsShareOpen(false)
      return
    }

    if (channel === 'whatsapp') {
      const waUrl = `https://wa.me/?text=${encodeURIComponent(`${shareText} ${url}`)}`
      window.open(waUrl, '_blank', 'noopener,noreferrer')
      setIsShareOpen(false)
    }
  }

  return (
    <section id="meet-vadu" className="py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-butter border-2 border-chai/10 px-4 py-10 sm:px-10 sm:py-12 md:px-14 md:py-14 shadow-xs">
          <ZigZagStairDoodle className="hidden sm:block absolute top-6 right-8 w-12 text-golden/55 rotate-12" />
          <LoopArrowDoodle className="hidden lg:block absolute top-8 left-[36%] w-28 text-chai/25 -scale-x-100 -rotate-12" />
          <SparkleDoodle className="hidden sm:block absolute bottom-6 right-8 w-8 text-chilli/40" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10">
            <motion.div
              initial={{ opacity: 0, y: 48 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ type: 'spring', stiffness: 220, damping: 20 }}
              className="lg:col-span-5 flex justify-center"
            >
              <div className="w-full max-w-xs sm:max-w-sm">
                <div className="relative w-full aspect-square overflow-hidden rounded-[2rem] bg-butter">
                  <img
                    src="/images/mascot.png"
                    alt="Smiling Vadu mascot holding a fresh vada pav"
                    className="h-full w-full object-contain origin-[81%_76%] scale-[1.45] mix-blend-multiply select-none"
                  />
                </div>
              </div>
            </motion.div>

            <div className="lg:col-span-7 text-center lg:text-left">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-cream border border-golden/50 px-4 py-1 text-xs sm:text-sm font-bold text-chai uppercase tracking-wider">
                Meet Vadu
              </span>

              <h2 className="mt-3 font-display text-4xl sm:text-5xl font-extrabold text-chai leading-tight">
                Your Friendly Neighbourhood{' '}
                <span className="text-chilli">Vada Pav</span> Plug
              </h2>

              <div className="mt-6 relative rounded-3xl bg-cream border-2 border-chai/10 p-5 sm:p-7 shadow-sm">
                <div
                  aria-hidden="true"
                  className="hidden lg:block absolute -left-3 top-8 h-5 w-5 rotate-45 bg-cream border-l-2 border-b-2 border-chai/10"
                />

                <div className="space-y-3 text-sm sm:text-base leading-relaxed text-chai/85">
                  <p>
                    Every batch at{' '}
                    <strong className="font-extrabold text-chai">Vadu</strong>{' '}
                    starts fresh—hand-spiced batata mashed with mustard seeds
                    and curry leaves, dipped in airy golden besan, and tucked
                    into warm buttered pav with fiery dry lasun chutney.
                  </p>
                  <p className="text-chai/75">
                    Pair it with a steaming glass of adrak-elaichi cutting chai
                    and tag us in your street-food cravings or share Vadu with
                    your chai gang!
                  </p>
                </div>

                {/* Social Links + Floating Share Dock */}
                <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                  <motion.a
                    href="https://www.instagram.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -2, scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                    className="inline-flex items-center gap-2 rounded-2xl bg-white border-2 border-chai/10 px-4 py-2.5 text-sm font-bold text-chai hover:border-chilli/50 hover:text-chilli transition-colors shadow-2xs"
                  >
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-gradient-to-tr from-amber-400 via-rose-500 to-purple-600 text-white">
                      <InstagramLogo className="h-3.5 w-3.5" />
                    </span>
                    <span>Instagram</span>
                  </motion.a>

                  <motion.a
                    href="https://www.facebook.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -2, scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                    className="inline-flex items-center gap-2 rounded-2xl bg-white border-2 border-chai/10 px-4 py-2.5 text-sm font-bold text-chai hover:border-blue-500/50 hover:text-blue-600 transition-colors shadow-2xs"
                  >
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-[#1877F2] text-white">
                      <FacebookLogo className="h-3.5 w-3.5" />
                    </span>
                    <span>Facebook</span>
                  </motion.a>

                  <div ref={shareRef} className="relative inline-block">
                    <AnimatePresence>
                      {isShareOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.92 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.92 }}
                          transition={{
                            type: 'spring',
                            stiffness: 420,
                            damping: 26,
                          }}
                          className="absolute bottom-full left-1/2 -translate-x-1/2 sm:left-auto sm:right-0 sm:translate-x-0 lg:left-1/2 lg:right-auto lg:-translate-x-1/2 mb-3 z-30 w-[268px] sm:w-[304px] rounded-3xl bg-chai text-cream p-2.5 shadow-2xl border border-cream/10"
                        >
                          <div className="grid grid-cols-4 gap-1.5">
                            <button
                              type="button"
                              onClick={() => handleShareOption('instagram')}
                              className="group flex flex-col items-center gap-1.5 rounded-2xl py-2 px-1 hover:bg-cream/10 active:scale-95 transition cursor-pointer"
                            >
                              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-tr from-amber-400 via-rose-500 to-purple-600 text-white shadow-sm group-hover:scale-105 transition-transform">
                                {copiedLabel === 'instagram' ? (
                                  <Check className="h-4 w-4" />
                                ) : (
                                  <InstagramLogo className="h-4 w-4" />
                                )}
                              </span>
                              <span className="text-[11px] font-bold text-cream/90">
                                {copiedLabel === 'instagram'
                                  ? 'Copied!'
                                  : 'Instagram'}
                              </span>
                            </button>

                            <button
                              type="button"
                              onClick={() => handleShareOption('facebook')}
                              className="group flex flex-col items-center gap-1.5 rounded-2xl py-2 px-1 hover:bg-cream/10 active:scale-95 transition cursor-pointer"
                            >
                              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1877F2] text-white shadow-sm group-hover:scale-105 transition-transform">
                                <FacebookLogo className="h-4 w-4" />
                              </span>
                              <span className="text-[11px] font-bold text-cream/90">
                                Facebook
                              </span>
                            </button>

                            <button
                              type="button"
                              onClick={() => handleShareOption('whatsapp')}
                              className="group flex flex-col items-center gap-1.5 rounded-2xl py-2 px-1 hover:bg-cream/10 active:scale-95 transition cursor-pointer"
                            >
                              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366] text-white shadow-sm group-hover:scale-105 transition-transform">
                                <WhatsAppLogo className="h-4 w-4" />
                              </span>
                              <span className="text-[11px] font-bold text-cream/90">
                                WhatsApp
                              </span>
                            </button>

                            <button
                              type="button"
                              onClick={() => handleShareOption('copy')}
                              className="group flex flex-col items-center gap-1.5 rounded-2xl py-2 px-1 hover:bg-cream/10 active:scale-95 transition cursor-pointer"
                            >
                              <span
                                className={`inline-flex h-10 w-10 items-center justify-center rounded-full shadow-sm group-hover:scale-105 transition-all ${
                                  copiedLabel === 'copy'
                                    ? 'bg-chutney text-white'
                                    : 'bg-golden text-chai'
                                }`}
                              >
                                {copiedLabel === 'copy' ? (
                                  <Check className="h-4 w-4 stroke-[2.75]" />
                                ) : (
                                  <Link2 className="h-4 w-4" />
                                )}
                              </span>
                              <span className="text-[11px] font-bold text-cream/90">
                                {copiedLabel === 'copy'
                                  ? 'Copied!'
                                  : 'Copy Link'}
                              </span>
                            </button>
                          </div>

                          <div
                            aria-hidden="true"
                            className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 sm:left-auto sm:right-10 sm:translate-x-0 lg:left-1/2 lg:right-auto lg:-translate-x-1/2 h-3 w-3 rotate-45 bg-chai"
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <motion.button
                      type="button"
                      whileHover={{ y: -2, scale: 1.03 }}
                      whileTap={{ scale: 0.96 }}
                      aria-expanded={isShareOpen}
                      onClick={() => setIsShareOpen((prev) => !prev)}
                      className="inline-flex items-center gap-2 rounded-2xl bg-golden px-5 py-2.5 text-sm font-extrabold text-chai border-b-4 border-amber-700 hover:bg-amber-400 active:border-b-0 active:translate-y-0.5 transition-all cursor-pointer shadow-xs"
                    >
                      <Share2 className="h-4 w-4 text-chilli" />
                      <span>Share</span>
                    </motion.button>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
                {MINI_STATS.map((stat) => (
                  <span
                    key={stat.label}
                    className="rounded-full bg-cream/90 border border-chai/10 px-4 py-1.5 text-xs sm:text-sm font-bold text-chai shadow-2xs"
                  >
                    {stat.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
