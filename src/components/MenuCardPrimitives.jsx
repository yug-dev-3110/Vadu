import { motion } from 'motion/react'
import { Coffee, ExternalLink, Flame } from 'lucide-react'
import { DEFAULT_ZOMATO_URL } from '../data/menu'

export function SpiceMeter({ level }) {
  if (level === 0) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-butter px-2.5 py-0.5 text-xs font-semibold text-chai/80">
        <Coffee className="h-3.5 w-3.5 text-golden" />
        <span>Cozy Sip</span>
      </span>
    )
  }

  return (
    <span
      className="inline-flex items-center gap-0.5"
      aria-label={`Spice level ${level} out of 3`}
      title={`Spice level: ${level}/3`}
    >
      {[1, 2, 3].map((idx) => (
        <Flame
          key={idx}
          className={`h-4 w-4 ${
            idx <= level
              ? 'text-chilli fill-chilli'
              : 'text-chai/20 fill-transparent'
          }`}
        />
      ))}
    </span>
  )
}

function TabRightFillet({ fill = '#FFFFFF' }) {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className="pointer-events-none absolute bottom-0 left-full h-4 w-4 text-chai/15 group-hover:text-golden/70 transition-colors"
    >
      <path
        d="M 0 0 L 1 0 L 1 1 A 14 14 0 0 0 15 15 L 16 15 L 16 16 L 0 16 Z"
        fill={fill}
      />
      <path
        d="M 1 0 L 1 1 A 14 14 0 0 0 15 15 L 16 15"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  )
}

function SculptedCornerSvg({ fill = '#FFFFFF' }) {
  return (
    <svg
      viewBox="0 0 186 78"
      aria-hidden="true"
      className="pointer-events-none absolute bottom-0 right-0 h-[78px] w-[186px] text-chai/15 group-hover:text-golden/70 transition-colors"
    >
      <path
        d="M 0 0 L 185 0 L 185 1 A 14 14 0 0 1 171 15 L 39 15 A 24 24 0 0 0 15 39 L 15 63 A 14 14 0 0 1 1 77 L 0 77 Z"
        fill={fill}
      />
      <path
        d="M 185 0 L 185 1 A 14 14 0 0 1 171 15 L 39 15 A 24 24 0 0 0 15 39 L 15 63 A 14 14 0 0 1 1 77 L 0 77"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
    </svg>
  )
}

export function SculptedCardShell({
  surfaceClass = 'bg-white',
  surfaceFill = '#FFFFFF',
  tagSlot,
  notchSlot,
  children,
}) {
  return (
    <div className="relative flex-1 flex flex-col justify-between">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className={`absolute inset-y-0 left-0 right-[185px] rounded-bl-[2rem] border-y-2 border-l-2 border-chai/15 group-hover:border-golden/70 transition-colors ${surfaceClass}`}
        />
        <div
          className={`absolute top-0 bottom-[77px] left-[calc(100%-186px)] right-0 rounded-tr-[2rem] border-t-2 border-r-2 border-chai/15 group-hover:border-golden/70 transition-colors ${surfaceClass}`}
        />
        <SculptedCornerSvg fill={surfaceFill} />
      </div>

      <div
        className={`absolute bottom-full left-0 inline-flex items-center gap-1.5 rounded-t-2xl border-2 border-b-0 border-chai/15 group-hover:border-golden/70 px-4 pt-2 pb-1.5 transition-colors ${surfaceClass}`}
      >
        {tagSlot}
        <TabRightFillet fill={surfaceFill} />
      </div>

      <div className="relative z-10 flex-1 flex flex-col justify-between">
        {children}
      </div>

      <div className="absolute bottom-0 right-0 z-20 w-[172px] h-[64px] flex items-end justify-end pb-1 pr-1">
        {notchSlot}
      </div>
    </div>
  )
}

export function ZomatoOrderButton({
  href = DEFAULT_ZOMATO_URL,
  itemName,
  size = 'card',
  className = '',
}) {
  const sizeClasses =
    size === 'hero'
      ? 'px-6 py-3.5 rounded-2xl gap-2.5'
      : size === 'nav'
        ? 'px-3.5 sm:px-4 py-2 rounded-full gap-1.5'
        : 'w-[154px] h-11 px-3 rounded-2xl justify-center gap-1.5'

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={
        itemName ? `Order ${itemName} on Zomato` : 'Order Vadu on Zomato'
      }
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.96 }}
      className={`inline-flex items-center bg-[#E23744] hover:bg-[#cb202d] text-white border-b-4 border-[#9e1622] active:border-b-0 active:translate-y-0.5 transition-all shadow-sm cursor-pointer select-none ${sizeClasses} ${className}`}
    >
      <span
        className={`font-semibold tracking-tight text-white/95 whitespace-nowrap ${
          size === 'hero'
            ? 'text-sm sm:text-base'
            : size === 'nav'
              ? 'text-xs sm:text-sm'
              : 'text-[11px]'
        }`}
      >
        Order on
      </span>
      <span
        className={`font-black italic tracking-tight uppercase leading-none text-white ${
          size === 'hero'
            ? 'text-lg sm:text-xl'
            : size === 'nav'
              ? 'text-sm sm:text-base'
              : 'text-sm'
        }`}
      >
        ZOMATO
      </span>
      {size !== 'nav' && (
        <ExternalLink
          className={`${
            size === 'hero' ? 'h-4 w-4' : 'h-3 w-3'
          } shrink-0 text-white/90`}
          aria-hidden="true"
        />
      )}
    </motion.a>
  )
}

export function SculptedMenuCard({ item, zomatoUrl }) {
  return (
    <motion.article
      layout
      key={item.id}
      initial={{ opacity: 0, scale: 0.92, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: 12 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      whileHover={{ y: -6 }}
      className="group relative pt-8 flex flex-col"
    >
      <SculptedCardShell
        surfaceClass="bg-white"
        surfaceFill="#FFFFFF"
        tagSlot={
          <>
            <span
              className="h-2 w-2 rounded-full bg-golden"
              aria-hidden="true"
            />
            <span className="text-xs font-extrabold tracking-wide text-chai">
              {item.tag}
            </span>
          </>
        }
        notchSlot={
          <ZomatoOrderButton
            href={item.zomatoUrl || zomatoUrl}
            itemName={item.name}
          />
        }
      >
        <div>
          <div className="px-3.5 pt-3.5">
            <div className="h-52 w-full overflow-hidden rounded-[1.5rem] bg-butter/60 p-3">
              <div className="h-full w-full flex items-center justify-center transition-transform duration-500 group-hover:scale-105">
                <img
                  src={item.image}
                  alt={item.name}
                  className={`h-full w-full mix-blend-multiply select-none ${item.imageClass}`}
                />
              </div>
            </div>
          </div>

          <div className="px-5 pt-4 pb-3">
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-display text-2xl font-extrabold text-chai leading-tight">
                {item.name}
              </h3>
              <div className="pt-1 shrink-0">
                <SpiceMeter level={item.spice} />
              </div>
            </div>

            <p className="mt-2 text-sm leading-relaxed text-chai/75">
              {item.description}
            </p>
          </div>
        </div>

        <div className="px-5 pb-4 pt-2 pr-[180px] min-h-[64px] flex items-center">
          <div>
            <span className="block text-[11px] font-bold uppercase tracking-wider text-chai/50">
              Price
            </span>
            <span className="font-display text-2xl font-extrabold text-chai leading-none">
              ₹{item.price}
            </span>
          </div>
        </div>
      </SculptedCardShell>
    </motion.article>
  )
}
