import { Sparkles } from 'lucide-react'
import { ZomatoOrderButton } from './MenuCardPrimitives'
import { DEFAULT_ZOMATO_URL } from '../data/menu'

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Menu', href: '/menu' },
]

export default function Navbar({
  onNavigate,
  currentPath = '/',
  zomatoUrl = DEFAULT_ZOMATO_URL,
}) {
  const handleNavClick = (e, href) => {
    if (onNavigate) {
      e.preventDefault()
      onNavigate(href)
    }
  }

  return (
    <header className="fixed top-0 inset-x-0 z-40 transform-gpu bg-cream/85 backdrop-blur-md border-b border-chai/10">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 py-3.5">
        <a
          href="/"
          onClick={(e) => handleNavClick(e, '#home')}
          className="group inline-flex items-center gap-2 focus:outline-none"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-golden text-chai shadow-sm border-b-2 border-amber-700 transition-transform group-hover:rotate-6">
            <Sparkles className="h-4 w-4" />
          </span>
          <span className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-chai">
            Vadu
          </span>
        </a>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-1 rounded-full bg-butter/80 border border-chai/10 px-2 py-1"
        >
          {NAV_LINKS.map((link) => {
            const isMenuPageActive =
              currentPath === '/menu' && link.href === '/menu'
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
                  isMenuPageActive
                    ? 'bg-chai text-cream'
                    : 'text-chai/80 hover:bg-cream hover:text-chai'
                }`}
              >
                {link.label}
              </a>
            )
          })}
        </nav>

        <ZomatoOrderButton size="nav" href={zomatoUrl} />
      </div>
    </header>
  )
}
