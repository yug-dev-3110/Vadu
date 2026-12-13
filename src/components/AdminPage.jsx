import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import {
  ArrowLeft,
  Check,
  Clock,
  ExternalLink,
  Eye,
  EyeOff,
  Link2,
  Loader2,
  Lock,
  LogOut,
  Power,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Store,
  UtensilsCrossed,
} from 'lucide-react'
import { DEFAULT_ZOMATO_URL } from '../data/menu'
import { supabase } from '../lib/supabase'
import { normalizeExternalUrl } from '../utils/zomatoLink'
import AdminMenuManager from './AdminMenuManager'

function formatLoginError(err) {
  const msg = (err?.message || '').toLowerCase()
  if (msg.includes('invalid login credentials') || msg.includes('invalid_credentials')) {
    return 'Wrong email or password. Please check your details and try again.'
  }
  if (msg.includes('email not confirmed')) {
    return 'Please confirm your email address before signing in.'
  }
  if (msg.includes('rate limit') || msg.includes('too many requests')) {
    return 'Too many attempts. Please wait a moment and try again.'
  }
  if (msg.includes('failed to fetch') || msg.includes('network')) {
    return 'Connection issue. Check your internet and try again.'
  }
  return 'Wrong email or password. Please try again.'
}

export default function AdminPage({
  authState,
  shopStatus,
  onToggleShop,
  onResetAuto,
  zomatoUrl,
  onSaveZomatoUrl,
  onResetZomatoUrl,
  menuItems,
  onCreateMenuItem,
  onUpdateMenuItem,
  onDeleteMenuItem,
  onBackHome,
  onOpenFullMenu,
}) {
  const { isOpen, mode, scheduledOpen } = shopStatus
  const { loading: authLoading, user, isAdmin } = authState

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [authSubmitting, setAuthSubmitting] = useState(false)
  const [authError, setAuthError] = useState('')

  const [draftUrl, setDraftUrl] = useState(zomatoUrl)
  const [syncedUrl, setSyncedUrl] = useState(zomatoUrl)
  const [urlError, setUrlError] = useState('')
  const [savedNotice, setSavedNotice] = useState(false)
  const [shopSaving, setShopSaving] = useState(false)
  const [adminError, setAdminError] = useState('')
  const savedTimerRef = useRef(null)

  if (zomatoUrl !== syncedUrl) {
    setSyncedUrl(zomatoUrl)
    setDraftUrl(zomatoUrl)
  }

  useEffect(() => {
    return () => {
      if (savedTimerRef.current) {
        clearTimeout(savedTimerRef.current)
      }
    }
  }, [])

  const handleSignIn = async (e) => {
    e.preventDefault()
    if (!supabase) {
      setAuthError('Supabase client is not configured.')
      return
    }
    setAuthError('')
    setAuthSubmitting(true)
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      })
      if (error) throw error
      setPassword('')
    } catch (err) {
      setAuthError(formatLoginError(err))
    } finally {
      setAuthSubmitting(false)
    }
  }

  const handleSignOut = async () => {
    if (!supabase) return
    await supabase.auth.signOut()
  }

  const previewNormalized = normalizeExternalUrl(draftUrl)

  const handleSaveLink = async (e) => {
    e.preventDefault()
    const result = normalizeExternalUrl(draftUrl)
    if (!result.valid) {
      setUrlError(result.reason)
      setSavedNotice(false)
      return
    }

    setUrlError('')
    setAdminError('')
    try {
      await onSaveZomatoUrl(result.url)
      setDraftUrl(result.url)
      setSavedNotice(true)

      if (savedTimerRef.current) {
        clearTimeout(savedTimerRef.current)
      }
      savedTimerRef.current = setTimeout(() => {
        setSavedNotice(false)
      }, 2500)
    } catch (err) {
      setUrlError(err.message || 'Could not save link to Supabase.')
    }
  }

  const handleResetLink = async () => {
    setUrlError('')
    setAdminError('')
    try {
      await onResetZomatoUrl()
      setDraftUrl(DEFAULT_ZOMATO_URL)
      setSavedNotice(true)
      if (savedTimerRef.current) {
        clearTimeout(savedTimerRef.current)
      }
      savedTimerRef.current = setTimeout(() => {
        setSavedNotice(false)
      }, 2500)
    } catch (err) {
      setUrlError(err.message || 'Could not reset link.')
    }
  }

  const handleShopToggle = async () => {
    setShopSaving(true)
    setAdminError('')
    try {
      await onToggleShop()
    } catch (err) {
      setAdminError(err.message || 'Could not update shop status.')
    } finally {
      setShopSaving(false)
    }
  }

  const handleShopResetAuto = async () => {
    setShopSaving(true)
    setAdminError('')
    try {
      await onResetAuto()
    } catch (err) {
      setAdminError(err.message || 'Could not resume auto schedule.')
    } finally {
      setShopSaving(false)
    }
  }

  const modeBadge =
    mode === 'manual_closed'
      ? {
          text: 'Intentionally Closed by Owner',
          pillClass: 'bg-rose-100 text-chilli border-chilli/30',
        }
      : mode === 'manual_open'
        ? {
            text: 'Manual Early/Late Open',
            pillClass: 'bg-amber-100 text-amber-900 border-golden/50',
          }
        : {
            text: 'Auto Schedule Active',
            pillClass: 'bg-emerald-100 text-chutney border-chutney/30',
          }

  return (
    <div className="min-h-screen pb-16 overflow-x-clip">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-6 sm:pt-10">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <motion.button
              type="button"
              onClick={onBackHome}
              whileHover={{ x: -3 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-2 rounded-full bg-white border-2 border-chai/10 px-4 py-2 text-sm font-bold text-chai shadow-2xs hover:border-golden/70 transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4 text-chilli" />
              <span>Back to Storefront</span>
            </motion.button>

            <button
              type="button"
              onClick={onOpenFullMenu}
              className="inline-flex items-center gap-2 rounded-full bg-butter border-2 border-chai/10 px-4 py-2 text-sm font-bold text-chai hover:border-golden/70 transition-colors cursor-pointer"
            >
              <UtensilsCrossed className="h-4 w-4 text-chilli" />
              <span>View Full Menu</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-chai text-cream px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider shadow-xs">
              <ShieldCheck className="h-3.5 w-3.5 text-golden" />
              <span>Owner Admin</span>
            </span>

            {user && (
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-1.5 rounded-full bg-white border-2 border-chai/12 px-3.5 py-1.5 text-xs font-bold text-chai hover:border-chilli hover:text-chilli transition-colors cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>Sign Out</span>
              </button>
            )}
          </div>
        </div>

        {/* Auth Gate */}
        {authLoading ? (
          <div className="mt-16 flex flex-col items-center justify-center py-16 text-center">
            <Loader2 className="h-8 w-8 animate-spin text-chilli" />
            <p className="mt-3 text-sm font-bold text-chai/70">
              Checking admin session...
            </p>
          </div>
        ) : !user ? (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-12 max-w-md mx-auto rounded-[2rem] bg-white border-2 border-chai/12 p-7 sm:p-9 shadow-sm"
          >
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-butter border border-golden/50 text-chilli mb-4">
              <Lock className="h-6 w-6" />
            </div>
            <h1 className="font-display text-3xl font-extrabold text-chai">
              Owner Admin Sign In
            </h1>
            <p className="mt-1.5 text-sm text-chai/75">
              Sign in with your authorized Vadu Supabase owner account to edit
              menu items, prices, shop status, and Zomato links.
            </p>

            <form onSubmit={handleSignIn} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-chai/70 mb-1.5">
                  Owner Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value)
                    if (authError) setAuthError('')
                  }}
                  placeholder="owner@vadu.in"
                  className="w-full rounded-2xl bg-cream/65 border-2 border-chai/15 px-4 py-3 text-sm font-semibold text-chai focus:outline-none focus:border-golden"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-chai/70 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value)
                      if (authError) setAuthError('')
                    }}
                    placeholder="••••••••"
                    className="w-full rounded-2xl bg-cream/65 border-2 border-chai/15 pl-4 pr-11 py-3 text-sm font-semibold text-chai focus:outline-none focus:border-golden"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded-xl text-chai/50 hover:text-chai cursor-pointer"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {authError && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-xl bg-rose-50 border border-chilli/30 px-3.5 py-2.5 text-xs font-bold text-chilli"
                >
                  <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5" />
                  <span>{authError}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={authSubmitting}
                className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-chilli py-3.5 text-base font-extrabold text-white border-b-4 border-rose-800 hover:bg-rose-600 active:border-b-0 active:translate-y-0.5 transition-all cursor-pointer disabled:opacity-60"
              >
                {authSubmitting && (
                  <Loader2 className="h-4 w-4 animate-spin" />
                )}
                <span>Sign In to Dashboard</span>
              </button>
            </form>
          </motion.div>
        ) : !isAdmin ? (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-12 max-w-lg mx-auto rounded-[2rem] bg-white border-2 border-chilli/30 p-7 sm:p-9 text-center shadow-sm"
          >
            <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 text-chilli">
              <ShieldAlert className="h-6 w-6" />
            </div>
            <h1 className="font-display text-3xl font-extrabold text-chai">
              Owner Access Required
            </h1>
            <p className="mt-2 text-sm text-chai/80">
              The account <strong>{user.email}</strong> does not have permission
              to manage the Vadu store. Please sign in with an authorized owner
              account.
            </p>
            <button
              type="button"
              onClick={handleSignOut}
              className="mt-5 rounded-2xl bg-chai px-6 py-2.5 text-sm font-bold text-cream hover:bg-chai/90 cursor-pointer"
            >
              Sign Out
            </button>
          </motion.div>
        ) : (
          <>
            {/* Authorized Dashboard Heading */}
            <div className="mt-8 flex flex-wrap items-end justify-between gap-3">
              <div>
                <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-chai leading-tight">
                  Vadu Kitchen{' '}
                  <span className="text-chilli">Command Center</span>
                </h1>
              </div>
            </div>

            {adminError && (
              <div className="mt-5 rounded-2xl bg-rose-50 border-2 border-chilli/35 px-4 py-3 text-sm font-bold text-chilli">
                {adminError}
              </div>
            )}

            {/* Shop Opening & Closing Control */}
            <motion.section
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              className="mt-8 rounded-[2rem] bg-white border-2 border-chai/12 p-6 sm:p-8 shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 font-display text-2xl sm:text-3xl font-extrabold text-chai">
                  <Store className="h-6 w-6 text-chilli" />
                  <span>Shop Open / Close Control</span>
                </span>

                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-extrabold ${modeBadge.pillClass}`}
                >
                  {modeBadge.text}
                </span>
              </div>

              <div
                className={`mt-6 rounded-3xl border-2 p-5 transition-colors ${
                  isOpen
                    ? 'bg-emerald-50/70 border-chutney/30'
                    : 'bg-rose-50/80 border-chilli/30'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="relative flex h-4 w-4 shrink-0">
                    {isOpen && (
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-chutney opacity-75" />
                    )}
                    <span
                      className={`relative inline-flex h-4 w-4 rounded-full ${
                        isOpen ? 'bg-chutney' : 'bg-chilli'
                      }`}
                    />
                  </span>

                  <div>
                    <p className="font-display text-2xl font-extrabold text-chai leading-none">
                      {isOpen
                        ? 'Shop is Currently OPEN'
                        : 'Shop is Currently CLOSED'}
                    </p>
                    <p className="mt-1 text-xs sm:text-sm font-semibold text-chai/75">
                      {isOpen
                        ? 'Customers see WE’RE OPEN! on the storefront and can order via Zomato.'
                        : 'Storefront hanging board displays CLOSED NOW.'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 rounded-2xl bg-butter/75 border border-chai/10 p-4 space-y-2 text-xs sm:text-sm text-chai/80">
                <div className="flex items-center gap-2 font-bold text-chai">
                  <Clock className="h-4 w-4 text-golden shrink-0" />
                  <span>
                    Scheduled Hours: Daily 10:00 AM – 11:00 PM (Currently{' '}
                    {scheduledOpen ? 'inside open hours' : 'outside open hours'})
                  </span>
                </div>

                {mode === 'manual_closed' ? (
                  <p className="text-chilli font-semibold flex items-start gap-2">
                    <Lock className="h-4 w-4 shrink-0 mt-0.5" />
                    <span>
                      Intentional close is active: the app will{' '}
                      <strong>not</strong> auto-open at 10:00 AM until you click{' '}
                      <strong>Open Shop Now</strong> or resume Auto Schedule.
                    </span>
                  </p>
                ) : mode === 'manual_open' ? (
                  <p className="text-amber-900 font-semibold">
                    Early/late manual open is active: if forgotten, the shop will
                    automatically close at the upcoming 11:00 PM boundary.
                  </p>
                ) : (
                  <p className="text-chai/75">
                    Auto Schedule is active: if you forget to open at 10:00 AM
                    or close at 11:00 PM, the hanging board updates
                    automatically.
                  </p>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <motion.button
                  type="button"
                  disabled={shopSaving}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={handleShopToggle}
                  className={`flex-1 min-w-[220px] inline-flex items-center justify-center gap-2.5 rounded-2xl px-6 py-4 text-base font-extrabold text-white border-b-4 active:border-b-0 active:translate-y-1 transition-all shadow-sm cursor-pointer disabled:opacity-60 ${
                    isOpen
                      ? 'bg-chilli border-rose-800 hover:bg-rose-600'
                      : 'bg-chutney border-emerald-800 hover:bg-emerald-600'
                  }`}
                >
                  <Power className="h-5 w-5" />
                  <span>{isOpen ? 'Close Shop Now' : 'Open Shop Now'}</span>
                </motion.button>

                {mode !== 'auto' && (
                  <motion.button
                    type="button"
                    disabled={shopSaving}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={handleShopResetAuto}
                    className="inline-flex items-center gap-2 rounded-2xl bg-butter border-2 border-chai/15 px-5 py-4 text-sm font-extrabold text-chai hover:border-golden transition-colors cursor-pointer disabled:opacity-60"
                  >
                    <RotateCcw className="h-4 w-4 text-chilli" />
                    <span>Resume Auto Schedule</span>
                  </motion.button>
                )}
              </div>
            </motion.section>

            {/* Zomato Shop Link Manager */}
            <motion.section
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                type: 'spring',
                stiffness: 260,
                damping: 24,
                delay: 0.1,
              }}
              className="mt-8 rounded-[2rem] bg-white border-2 border-chai/12 p-6 sm:p-8 shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="inline-flex items-center gap-2.5">
                    <span className="inline-flex items-center rounded-xl bg-[#E23744] px-3 py-1 text-xs font-black italic uppercase tracking-wide text-white shadow-2xs">
                      ZOMATO
                    </span>
                    <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-chai">
                      Zomato Shop Link
                    </h2>
                  </div>
                  <p className="mt-2 text-xs sm:text-sm text-chai/75 max-w-2xl">
                    Paste your Zomato restaurant page URL below. All{' '}
                    <strong>Order on ZOMATO</strong> buttons across the website
                    redirect here (unless a dish has a custom link).
                  </p>
                </div>

                <a
                  href={zomatoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-2xl bg-golden px-4 py-2.5 text-xs sm:text-sm font-extrabold text-chai border-b-4 border-amber-700 hover:bg-amber-400 active:border-b-0 active:translate-y-0.5 transition-all"
                >
                  <span>Test Live Link</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              <form onSubmit={handleSaveLink} className="mt-6 space-y-4">
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-1">
                    <Link2 className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-chai/45" />
                    <input
                      type="text"
                      value={draftUrl}
                      onChange={(e) => {
                        setDraftUrl(e.target.value)
                        if (urlError) setUrlError('')
                        if (savedNotice) setSavedNotice(false)
                      }}
                      placeholder="https://www.zomato.com/your-shop or www.youtube.com"
                      aria-label="Zomato shop link"
                      className="w-full rounded-2xl bg-cream/65 border-2 border-chai/15 pl-11 pr-4 py-3.5 text-sm sm:text-base font-semibold text-chai placeholder:text-chai/40 focus:outline-none focus:border-[#E23744] transition-colors"
                    />
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.96 }}
                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#E23744] hover:bg-[#cb202d] px-6 py-3.5 text-sm sm:text-base font-extrabold text-white border-b-4 border-[#9e1622] active:border-b-0 active:translate-y-0.5 transition-all cursor-pointer shadow-xs shrink-0"
                  >
                    {savedNotice ? (
                      <>
                        <Check className="h-4 w-4 stroke-[2.75]" />
                        <span>Saved!</span>
                      </>
                    ) : (
                      <span>Save Zomato Link</span>
                    )}
                  </motion.button>

                  {zomatoUrl !== DEFAULT_ZOMATO_URL && (
                    <button
                      type="button"
                      onClick={handleResetLink}
                      className="inline-flex items-center justify-center gap-1.5 rounded-2xl bg-butter border-2 border-chai/15 px-4 py-3.5 text-xs sm:text-sm font-bold text-chai hover:border-golden transition-colors cursor-pointer shrink-0"
                    >
                      <RotateCcw className="h-4 w-4 text-chilli" />
                      <span>Reset</span>
                    </button>
                  )}
                </div>

                {urlError ? (
                  <p className="text-xs sm:text-sm font-bold text-chilli">
                    {urlError}
                  </p>
                ) : (
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-butter/60 border border-chai/10 px-4 py-2.5 text-xs font-semibold text-chai/80">
                    <span className="truncate">
                      {previewNormalized.valid ? (
                        <>
                          Redirect target:{' '}
                          <span className="font-bold text-chai">
                            {previewNormalized.url}
                          </span>
                        </>
                      ) : (
                        'Enter a domain or full URL above to update your order redirect.'
                      )}
                    </span>
                    <span className="text-chutney font-extrabold shrink-0">
                      Synced with Supabase
                    </span>
                  </div>
                )}
              </form>
            </motion.section>

            {/* Full Menu CRUD Manager */}
            <AdminMenuManager
              menuItems={menuItems}
              onCreateItem={onCreateMenuItem}
              onUpdateItem={onUpdateMenuItem}
              onDeleteItem={onDeleteMenuItem}
            />
          </>
        )}
      </div>
    </div>
  )
}
