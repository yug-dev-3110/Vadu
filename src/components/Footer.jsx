import { motion } from 'motion/react'
import { Clock, ExternalLink, Heart, MapPin } from 'lucide-react'

const CURRENT_YEAR = new Date().getFullYear()

const STORE_ADDRESS = 'Science City, Sola, Ahmedabad, Gujarat'
const GOOGLE_MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(STORE_ADDRESS)}`

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Menu', href: '/menu' },
  { label: 'The Bite', href: '#the-bite' },
  { label: 'Meet Vadu', href: '#meet-vadu' },
  { label: 'Owner Admin', href: '/admin' },
]

function SocialLink({ label, href, children }) {
  return (
    <motion.a
      href={href}
      onClick={(e) => e.preventDefault()}
      aria-label={label}
      whileHover={{ y: -4, scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      transition={{ type: 'spring', stiffness: 400, damping: 18 }}
      className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-cream/10 border border-cream/15 text-cream hover:bg-golden hover:text-chai hover:border-golden transition-colors"
    >
      {children}
    </motion.a>
  )
}

export default function Footer({ onNavigate }) {
  const handleLinkClick = (e, href) => {
    if (onNavigate) {
      e.preventDefault()
      onNavigate(href)
    }
  }

  return (
    <footer className="mt-8 rounded-t-[2.5rem] bg-chai text-cream">
      <div className="mx-auto max-w-6xl px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="#home"
              onClick={(e) => handleLinkClick(e, '#home')}
              className="group inline-flex items-center gap-3"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-cream p-1 shadow-sm border-b-2 border-amber-500/80 transition-transform duration-200 group-hover:rotate-6">
                <img
                  src="/images/vadu-logo.png"
                  alt="Vadu logo"
                  className="h-full w-full object-contain"
                />
              </span>
              <span className="font-display text-3xl font-extrabold tracking-tight text-cream">
                Vadu
              </span>
            </a>

            <p className="mt-4 max-w-sm text-base leading-relaxed text-cream/80">
              Made with extra chutney, crispy edges &amp; lots of love.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-cream/10 px-4 py-2 text-sm font-semibold text-butter">
              <Clock className="h-4 w-4 text-golden" />
              <span>Daily: 10:00 AM – 11:00 PM</span>
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-lg font-extrabold text-golden uppercase tracking-wide">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold text-cream/80">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="hover:text-golden transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-display text-lg font-extrabold text-golden uppercase tracking-wide">
              Find &amp; Follow Us
            </h3>

            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-start gap-2 text-sm text-cream/85 hover:text-golden transition-colors"
            >
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-chilli" />
              <span>{STORE_ADDRESS}</span>
            </a>

            <div className="mt-3">
              <motion.a
                href={GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                className="inline-flex items-center gap-2 rounded-2xl bg-golden px-4 py-2 text-xs sm:text-sm font-extrabold text-chai border-b-4 border-amber-700 hover:bg-amber-400 active:border-b-0 active:translate-y-0.5 transition-all shadow-xs"
              >
                <MapPin className="h-4 w-4 text-chilli" />
                <span>Open in Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </motion.a>
            </div>

            <div className="mt-5 flex items-center gap-3">
              <SocialLink label="Vadu on Instagram" href="#instagram">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </SocialLink>

              <SocialLink label="Vadu on X" href="#x">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
                  <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
                </svg>
              </SocialLink>

              <SocialLink label="Vadu on YouTube" href="#youtube">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                  <path d="m10 15 5-3-5-3v6Z" />
                </svg>
              </SocialLink>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-cream/15 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-medium text-cream/65">
          <p>© {CURRENT_YEAR} Vadu Kitchens. All cravings reserved.</p>
          <p className="inline-flex items-center gap-1.5">
            <span>Freshly fried with</span>
            <Heart className="h-3.5 w-3.5 text-chilli fill-chilli" />
            <span>and extra butter</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
