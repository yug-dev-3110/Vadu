import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import HangingOpenBoard from './HangingOpenBoard'
import { ZomatoOrderButton } from './MenuCardPrimitives'
import { DEFAULT_ZOMATO_URL } from '../data/menu'
import {
  LoopArrowDoodle,
  SparkleDoodle,
  ZigZagStairDoodle,
} from './DoodleVectors'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 260, damping: 22 },
  },
}

const STICKERS = [
  {
    text: '🧀 Extra Cheese Pull',
    className:
      'top-3 left-2 sm:top-6 sm:left-4 -rotate-6 bg-white border-golden/70 text-chai',
    delay: 0.2,
  },
  {
    text: '🌶️ Free Fried Mirchi',
    className:
      'bottom-2 left-3 sm:bottom-6 sm:left-6 rotate-3 bg-butter border-chilli/40 text-chilli',
    delay: 0.35,
  },
  {
    text: '☕ Kadak Chai',
    className:
      'top-4 right-2 sm:top-8 sm:right-4 rotate-6 bg-white border-chai/20 text-chai',
    delay: 0.5,
  },
]

export default function Hero({
  onExploreMenu,
  shopStatus,
  zomatoUrl = DEFAULT_ZOMATO_URL,
}) {
  return (
    <section
      id="home"
      className="relative overflow-x-clip pt-0 pb-16 sm:pb-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_45%,rgba(254,240,216,0.95)_0%,rgba(255,248,238,0)_65%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* Hanging Wooden Open/Closed Signboard Attached Directly Below Navbar */}
        <HangingOpenBoard
          isOpen={shopStatus?.isOpen}
          isManualClosed={shopStatus?.isManualClosed}
          className="flex justify-center mb-4 lg:mb-0 lg:block lg:absolute lg:top-0 lg:right-6 xl:right-8 lg:z-30"
        />

        <div className="relative grid grid-cols-1 items-center gap-10 lg:pt-14 lg:grid-cols-12 lg:gap-8">
          <ZigZagStairDoodle className="hidden lg:block absolute top-10 -left-4 w-12 text-golden/55 -rotate-12" />
          <LoopArrowDoodle className="hidden lg:block absolute -bottom-6 left-[40%] w-36 text-chai/25 rotate-6" />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-6 text-center lg:text-left"
        >
          <motion.div variants={itemVariants} className="inline-flex">
            <span className="inline-flex items-center gap-2 rounded-full bg-butter border-2 border-golden/50 px-4 py-1.5 text-sm font-bold text-chai shadow-xs">
              <span aria-hidden="true">🔥</span>
              <span>Freshly Fried Every 5 Mins</span>
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="mt-5 font-display text-5xl sm:text-6xl md:text-7xl font-extrabold leading-[1.06] tracking-tight text-chai"
          >
            Hot, <span className="text-golden">Crispy</span> &amp; Dangerously{' '}
            <span className="text-chilli">Cute.</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-5 mx-auto lg:mx-0 max-w-xl text-base sm:text-lg leading-relaxed text-chai/80"
          >
            Pillowy buttered pav, golden batata vada straight out of the kadhai,
            fiery dry lasun chutney, and steaming kadak masala chai made for true
            street-food lovers.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4"
          >
            <button
              type="button"
              onClick={onExploreMenu}
              className="inline-flex items-center gap-2 rounded-2xl bg-golden px-7 py-3.5 text-base font-extrabold text-chai border-b-4 border-amber-700 hover:bg-amber-400 active:border-b-0 active:translate-y-1 transition-all shadow-sm cursor-pointer"
            >
              <span>Explore Menu</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <ZomatoOrderButton size="hero" href={zomatoUrl} />
          </motion.div>
        </motion.div>

          <div className="lg:col-span-6 relative flex items-center justify-center py-6 sm:py-8 lg:pt-20">
          <div
            aria-hidden="true"
            className="absolute h-72 w-72 sm:h-96 sm:w-96 rounded-full bg-butter/85 blur-2xl"
          />

          <ZigZagStairDoodle className="hidden sm:block absolute top-2 lg:top-24 right-2 w-11 text-golden/55 rotate-12" />
          <SparkleDoodle className="hidden sm:block absolute bottom-4 right-4 w-8 text-chilli/45" />

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 180, damping: 20 }}
            className="relative w-full max-w-lg rounded-[2.5rem] bg-butter/60 p-4 sm:p-6"
          >
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="relative z-10 translate-y-4 sm:translate-y-6"
            >
              <img
                src="/images/combo-hero.png"
                alt="Vadu combo platter with classic vada pav, cheese vada pav, crispy fries, and steaming masala chai"
                className="w-full h-auto mix-blend-multiply select-none"
              />
            </motion.div>

            {STICKERS.map((sticker) => (
              <motion.div
                key={sticker.text}
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  type: 'spring',
                  stiffness: 320,
                  damping: 18,
                  delay: sticker.delay,
                }}
                whileHover={{
                  rotate: [0, -5, 5, 0],
                  scale: 1.07,
                  transition: { duration: 0.35 },
                }}
                className={`absolute z-20 rounded-full border-2 px-3 sm:px-4 py-1.5 text-xs sm:text-sm font-bold shadow-md select-none cursor-default ${sticker.className}`}
              >
                {sticker.text}
              </motion.div>
            ))}
          </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
