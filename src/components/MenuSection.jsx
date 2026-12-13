import { motion } from 'motion/react'
import { ArrowRight, Crown, Sparkles, UtensilsCrossed } from 'lucide-react'
import { COMBO_ITEM_ID } from '../data/menu'
import {
  SculptedCardShell,
  SpiceMeter,
  ZomatoOrderButton,
} from './MenuCardPrimitives'
import {
  BurstRaysDoodle,
  CrownDoodle,
  LoopArrowDoodle,
  MarkerUnderlineDoodle,
  SparkleDoodle,
  ZigZagStairDoodle,
} from './DoodleVectors'

export default function MenuSection({
  menuItems = [],
  onOpenFullMenu,
  zomatoUrl,
}) {
  const availableItems = menuItems.filter((item) => item.isAvailable !== false)

  const heroItem =
    availableItems.find((item) => item.isTopSeller) ??
    availableItems.find((item) => item.id === COMBO_ITEM_ID) ??
    availableItems[0]

  const freshAdditions = availableItems.filter((item) => item.isNew)

  if (!heroItem) return null

  return (
    <section id="menu" className="py-16 sm:py-24 overflow-x-clip">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Giant Editorial "Top #1 Most Ordered" + Doodles */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ type: 'spring', stiffness: 240, damping: 22 }}
            className="relative lg:col-span-6 text-center lg:text-left"
          >
            <ZigZagStairDoodle className="hidden sm:block absolute -top-6 right-4 lg:right-12 w-12 text-golden/60 rotate-12" />
            <SparkleDoodle className="hidden sm:block absolute bottom-20 -left-6 w-8 text-chilli/45" />
            <LoopArrowDoodle className="hidden lg:block absolute top-24 right-0 xl:right-4 w-32 text-chai/25 rotate-6" />

            <span className="inline-flex items-center gap-1.5 rounded-full bg-butter border border-golden/50 px-4 py-1.5 text-xs sm:text-sm font-extrabold text-chai uppercase tracking-wider shadow-2xs">
              <span>★ Crowd Favourite</span>
            </span>

            <h2 className="mt-6 font-display font-extrabold tracking-tight text-chai">
              <span className="inline-flex items-center justify-center lg:justify-start gap-3 sm:gap-5 text-5xl sm:text-7xl xl:text-8xl leading-[0.92]">
                <span className="relative inline-block">
                  Top
                  <BurstRaysDoodle className="absolute -top-5 -left-6 h-7 w-7 sm:h-10 sm:w-10 text-golden" />
                </span>

                <span className="relative inline-flex items-center justify-center rounded-2xl sm:rounded-3xl bg-golden border-2 border-chai px-3.5 sm:px-5 py-0.5 text-4xl sm:text-6xl xl:text-7xl text-chai -rotate-6 shadow-[4px_5px_0px_#3B2314]">
                  <CrownDoodle className="absolute -top-6 sm:-top-7 left-1/2 -translate-x-1/2 h-6 w-8 sm:h-7 sm:w-10 text-chilli" />
                  #1
                </span>
              </span>

              <span className="mt-2 sm:mt-3 block text-5xl sm:text-7xl xl:text-8xl leading-[0.95]">
                Most{' '}
                <span className="relative inline-block text-chilli">
                  Ordered
                  <MarkerUnderlineDoodle className="absolute -bottom-2 sm:-bottom-3 left-0 w-full h-4 sm:h-5 text-golden" />
                </span>
              </span>
            </h2>

            <p className="mt-6 max-w-md mx-auto lg:mx-0 text-base sm:text-lg leading-relaxed text-chai/80">
              Our #1 street-food feast that foodies order first — freshly made
              and delivered straight through Zomato.
            </p>

            {/* Desktop "Show Full Menu" CTA */}
            <div className="hidden lg:flex items-center gap-4 mt-8">
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                onClick={onOpenFullMenu}
                className="inline-flex items-center gap-2.5 rounded-2xl bg-chai px-7 py-3.5 text-base font-extrabold text-cream border-b-4 border-stone-950 hover:bg-chai/90 active:border-b-0 active:translate-y-1 transition-all shadow-sm cursor-pointer"
              >
                <UtensilsCrossed className="h-4 w-4 text-golden" />
                <span>Show Full Menu</span>
                <ArrowRight className="h-4 w-4 text-golden" />
              </motion.button>

              <span className="text-sm font-bold text-chai/60">
                All {availableItems.length} dishes on{' '}
                <span className="text-chai">/menu</span>
              </span>
            </div>
          </motion.div>

          {/* Right Column: ONLY Top #1 Most Ordered Product */}
          <div className="lg:col-span-6 w-full max-w-lg mx-auto lg:max-w-none">
            <motion.article
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -5 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              className="group relative pt-8 flex flex-col"
            >
              <SculptedCardShell
                surfaceClass="bg-butter"
                surfaceFill="#FEF0D8"
                tagSlot={
                  <>
                    <Crown className="h-4 w-4 text-chilli fill-golden" />
                    <span className="text-xs font-extrabold tracking-wide text-chai uppercase">
                      {heroItem.topSellerBadge ?? '#1 Most Ordered'}
                    </span>
                  </>
                }
                notchSlot={
                  <ZomatoOrderButton
                    href={heroItem.zomatoUrl || zomatoUrl}
                    itemName={heroItem.name}
                  />
                }
              >
                <div>
                  <div className="p-3.5 sm:p-5 pb-2">
                    <div className="relative h-52 sm:h-72 w-full overflow-hidden rounded-[1.5rem] bg-cream p-3 sm:p-4">
                      <span className="absolute top-3 right-3 z-10 inline-flex items-center gap-1 rounded-full bg-chai px-3 py-1 text-xs font-extrabold text-golden shadow-xs">
                        <span>★ Crowd Pick</span>
                      </span>

                      <div className="h-full w-full flex items-center justify-center transition-transform duration-500 group-hover:scale-105">
                        <img
                          src={heroItem.image}
                          alt={heroItem.name}
                          className={`h-full w-full mix-blend-multiply select-none ${heroItem.imageClass}`}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="px-5 sm:px-6 pt-2.5 sm:pt-3 pb-3">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-2xl sm:text-4xl font-extrabold text-chai leading-tight">
                        {heroItem.name}
                      </h3>
                      <div className="pt-1 shrink-0">
                        <SpiceMeter level={heroItem.spice} />
                      </div>
                    </div>

                    <p className="mt-2 text-sm sm:text-base leading-relaxed text-chai/80">
                      {heroItem.description}
                    </p>

                    {heroItem.highlights && heroItem.highlights.length > 0 && (
                      <div className="mt-3 sm:mt-4 flex flex-wrap gap-1.5 sm:gap-2">
                        {heroItem.highlights.map((chip) => (
                          <span
                            key={chip}
                            className="rounded-full bg-cream border border-chai/10 px-2.5 sm:px-3 py-1 text-[11px] sm:text-xs font-bold text-chai"
                          >
                            ✓ {chip}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="px-5 sm:px-6 pb-5 pt-2 sm:pt-3 pr-[180px] min-h-[68px] flex items-center">
                  <div>
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-chai/55">
                      Price
                    </span>
                    <div className="flex items-baseline gap-2">
                      <span className="font-display text-2xl sm:text-3xl font-extrabold text-chai leading-none">
                        ₹{heroItem.price}
                      </span>
                      <span className="text-xs font-extrabold text-chutney">
                        Best Value
                      </span>
                    </div>
                  </div>
                </div>
              </SculptedCardShell>
            </motion.article>
          </div>
        </div>

        {/* Fresh Additions Showcase on Home Page */}
        {freshAdditions.length > 0 && (
          <div className="mt-14 sm:mt-16">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-chilli px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-white">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>New on Menu</span>
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-chai">
                  Crispy Samosas &amp; Grilled Sandwich
                </h3>
              </div>

              <button
                type="button"
                onClick={onOpenFullMenu}
                className="hidden sm:inline-flex items-center gap-1.5 text-sm font-extrabold text-chilli hover:text-chai transition-colors cursor-pointer"
              >
                <span>See all {availableItems.length} dishes</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
              {freshAdditions.map((item, idx) => (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    type: 'spring',
                    stiffness: 260,
                    damping: 22,
                    delay: idx * 0.06,
                  }}
                  whileHover={{ y: -4 }}
                  className="group rounded-3xl bg-white border-2 border-chai/12 hover:border-golden/70 p-3 sm:p-4 flex flex-col justify-between transition-colors shadow-2xs"
                >
                  <div>
                    <div className="relative h-32 sm:h-40 w-full overflow-hidden rounded-2xl bg-butter/60 p-2">
                      <span className="absolute top-2 left-2 z-10 rounded-full bg-cream/95 border border-chai/10 px-2.5 py-0.5 text-[10px] sm:text-[11px] font-extrabold text-chai">
                        {item.category}
                      </span>
                      <div className="absolute top-2 right-2 z-10 rounded-full bg-cream/95 border border-chai/10 px-2 py-1">
                        <SpiceMeter level={item.spice} />
                      </div>
                      <div className="h-full w-full flex items-center justify-center transition-transform duration-500 group-hover:scale-105">
                        <img
                          src={item.image}
                          alt={item.name}
                          className={`h-full w-full mix-blend-multiply select-none ${item.imageClass}`}
                        />
                      </div>
                    </div>

                    <div className="mt-3 flex items-start justify-between gap-1.5">
                      <h4 className="font-display text-base sm:text-xl font-extrabold text-chai leading-tight">
                        {item.name}
                      </h4>
                      <span className="font-display text-base sm:text-xl font-extrabold text-chilli shrink-0">
                        ₹{item.price}
                      </span>
                    </div>

                    <p className="mt-1 text-xs text-chai/75 line-clamp-2">
                      {item.description}
                    </p>
                  </div>

                  <a
                    href={item.zomatoUrl || zomatoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#E23744] hover:bg-[#cb202d] border-b-2 border-[#9e1622] px-3 py-2 text-xs font-extrabold text-white transition-colors"
                  >
                    <span>Order on</span>
                    <span className="italic font-black tracking-tight">
                      ZOMATO
                    </span>
                  </a>
                </motion.article>
              ))}
            </div>
          </div>
        )}

        {/* Mobile/Tablet "Show Full Menu" CTA */}
        <div className="mt-8 lg:hidden rounded-[2rem] bg-butter/90 border-2 border-chai/10 p-5 text-center shadow-xs">
          <p className="font-display text-xl font-extrabold text-chai">
            Hungry for Vada Pav, Samosas &amp; Sandwiches?
          </p>
          <p className="mt-1 text-xs sm:text-sm text-chai/75">
            Browse all {availableItems.length} dishes, cutting chai &amp; combos
            on one page.
          </p>
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={onOpenFullMenu}
            className="mt-4 w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-chai px-6 py-3.5 text-sm font-extrabold text-cream border-b-4 border-stone-950 hover:bg-chai/90 active:border-b-0 active:translate-y-0.5 transition-all shadow-sm cursor-pointer"
          >
            <UtensilsCrossed className="h-4 w-4 text-golden" />
            <span>Show Full Menu</span>
            <ArrowRight className="h-4 w-4 text-golden" />
          </motion.button>
        </div>
      </div>
    </section>
  )
}
