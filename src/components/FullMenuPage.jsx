import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, Search, Sparkles, X } from 'lucide-react'
import { SculptedMenuCard } from './MenuCardPrimitives'
import {
  LoopArrowDoodle,
  SparkleDoodle,
  ZigZagStairDoodle,
} from './DoodleVectors'

const FULL_MENU_TABS = [
  'All',
  'Vada Pavs',
  'Samosas',
  'Sandwiches',
  'Sides & Chai',
  'Combos',
]

const CATEGORIES_ORDER = [
  'Vada Pavs',
  'Samosas',
  'Sandwiches',
  'Sides & Chai',
  'Combos',
]

const SECTION_META = {
  'Vada Pavs': {
    subtitle: 'Golden batata vadas tucked in soft, warm buttered pav.',
  },
  Samosas: {
    subtitle:
      'Crisp flaky samosas served with zesty green mint & sweet tamarind chutney.',
  },
  Sandwiches: {
    subtitle:
      'Golden grilled Bombay sandwiches stacked with fresh veggies & green chutney.',
  },
  'Sides & Chai': {
    subtitle: 'Crispy salted fries and steaming adrak-elaichi cutting chai.',
  },
  Combos: {
    subtitle: 'Full street-food feasts bundled for maximum cravings.',
  },
}

export default function FullMenuPage({ menuItems = [], onBackHome, zomatoUrl }) {
  const [selectedTab, setSelectedTab] = useState('All')
  const [query, setQuery] = useState('')

  const availableItems = menuItems.filter((item) => item.isAvailable !== false)
  const normalizedQuery = query.trim().toLowerCase()

  const filteredItems = availableItems.filter((item) => {
    const matchesTab = selectedTab === 'All' || item.category === selectedTab
    const matchesQuery =
      normalizedQuery === '' ||
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.description.toLowerCase().includes(normalizedQuery) ||
      item.tag.toLowerCase().includes(normalizedQuery) ||
      item.category.toLowerCase().includes(normalizedQuery)
    return matchesTab && matchesQuery
  })

  const showGroupedSections = selectedTab === 'All' && normalizedQuery === ''

  return (
    <div className="min-h-screen pb-16 overflow-x-clip">
      {/* Top Menu Page Header */}
      <section className="relative pt-6 sm:pt-10 pb-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex items-center justify-between gap-3">
            <motion.button
              type="button"
              onClick={onBackHome}
              whileHover={{ x: -3 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-2 rounded-full bg-white border-2 border-chai/10 px-4 py-2 text-sm font-bold text-chai shadow-2xs hover:border-golden/70 transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4 text-chilli" />
              <span>Back to Home</span>
            </motion.button>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-butter border border-golden/50 px-3.5 py-1.5 text-xs font-extrabold text-chai">
              <Sparkles className="h-3.5 w-3.5 text-chilli" />
              <span>{availableItems.length} Fresh Items</span>
            </span>
          </div>

          <div className="relative mt-8 text-center max-w-2xl mx-auto">
            <ZigZagStairDoodle className="hidden md:block absolute -left-16 top-2 w-12 text-golden/60 -rotate-12" />
            <LoopArrowDoodle className="hidden md:block absolute -right-24 top-2 w-28 text-chai/25 rotate-[135deg]" />
            <SparkleDoodle className="hidden sm:block absolute left-2 bottom-0 w-7 text-chilli/40" />

            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold text-chai leading-tight">
              The Full <span className="text-golden">Vadu</span> Menu
            </h1>
            <p className="mt-3 text-sm sm:text-lg text-chai/75">
              Vada pavs, crispy samosas, grilled sandwiches, golden fries &amp;
              cutting chai — order straight on Zomato.
            </p>
          </div>

          {/* Search & Category Controls */}
          <div className="mt-8 flex flex-col items-center gap-4">
            <div className="relative w-full max-w-md">
              <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-chai/45" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search vada pav, samosa, sandwich, chai..."
                aria-label="Search menu items"
                className="w-full rounded-full bg-white border-2 border-chai/10 pl-11 pr-10 py-3 text-sm font-semibold text-chai placeholder:text-chai/45 focus:outline-none focus:border-golden transition-colors shadow-2xs"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-butter text-chai hover:bg-golden/40 transition-colors cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div
              role="tablist"
              aria-label="Full menu categories"
              className="inline-flex flex-wrap justify-center gap-1.5 rounded-3xl sm:rounded-full bg-butter/85 border-2 border-chai/10 p-1.5 shadow-xs"
            >
              {FULL_MENU_TABS.map((tab) => {
                const isActive = selectedTab === tab
                return (
                  <button
                    key={tab}
                    role="tab"
                    aria-selected={isActive}
                    type="button"
                    onClick={() => setSelectedTab(tab)}
                    className={`relative rounded-full px-3.5 sm:px-5 py-2 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                      isActive ? 'text-cream' : 'text-chai/75 hover:text-chai'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="fullMenuTab"
                        transition={{
                          type: 'spring',
                          stiffness: 420,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-full bg-chai shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{tab}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Menu Content */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 mt-4">
        <AnimatePresence mode="wait">
          {showGroupedSections ? (
            <motion.div
              key="grouped-view"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-14"
            >
              {CATEGORIES_ORDER.map((categoryName) => {
                const itemsInCat = availableItems.filter(
                  (item) => item.category === categoryName,
                )
                if (itemsInCat.length === 0) return null
                const meta = SECTION_META[categoryName]
                return (
                  <section key={categoryName}>
                    <div className="flex flex-wrap items-end justify-between gap-2 border-b-2 border-chai/10 pb-3">
                      <div>
                        <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-chai">
                          {categoryName}
                        </h2>
                        <p className="mt-1 text-xs sm:text-sm text-chai/70">
                          {meta.subtitle}
                        </p>
                      </div>
                      <span className="rounded-full bg-butter border border-chai/10 px-3 py-1 text-xs font-extrabold text-chai">
                        {itemsInCat.length}{' '}
                        {itemsInCat.length === 1 ? 'item' : 'items'}
                      </span>
                    </div>

                    <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8 md:gap-x-8 md:gap-y-10">
                      {itemsInCat.map((item) => (
                        <SculptedMenuCard
                          key={item.id}
                          item={item}
                          zomatoUrl={zomatoUrl}
                        />
                      ))}
                    </div>
                  </section>
                )
              })}
            </motion.div>
          ) : filteredItems.length === 0 ? (
            <motion.div
              key="empty-search"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="my-10 rounded-[2rem] bg-butter border-2 border-chai/10 px-6 py-12 text-center max-w-md mx-auto"
            >
              <div className="text-4xl mb-3">🌶️</div>
              <h3 className="font-display text-2xl font-extrabold text-chai">
                No cravings matched &ldquo;{query}&rdquo;
              </h3>
              <p className="mt-2 text-sm text-chai/75">
                Try searching for Vada Pav, Samosa, Sandwich, Cheese, Fries, or
                Chai.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  setSelectedTab('All')
                }}
                className="mt-5 rounded-2xl bg-golden px-5 py-2.5 text-sm font-extrabold text-chai border-b-4 border-amber-700 hover:bg-amber-400 active:border-b-0 active:translate-y-0.5 transition-all cursor-pointer"
              >
                Show All Dishes
              </button>
            </motion.div>
          ) : (
            <motion.div
              key={`${selectedTab}-${normalizedQuery}`}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8 md:gap-x-8 md:gap-y-10"
            >
              {filteredItems.map((item) => (
                <SculptedMenuCard
                  key={item.id}
                  item={item}
                  zomatoUrl={zomatoUrl}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
