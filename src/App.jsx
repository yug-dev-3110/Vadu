import { useCallback, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import { DEFAULT_ZOMATO_URL } from './data/menu'
import { isSupabaseConfigured, supabase } from './lib/supabase'
import {
  checkIsAdminUser,
  createMenuItem,
  deleteMenuItem,
  fetchMenuItems,
  fetchShopSettings,
  getFallbackMenuItems,
  saveShopSettings,
  updateMenuItem,
} from './services/vaduApi'
import {
  computeNextControlForToggle,
  evaluateShopStatus,
  loadShopControl,
  saveShopControl,
} from './utils/shopStatus'
import { loadZomatoShopUrl, saveZomatoShopUrl } from './utils/zomatoLink'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import MenuSection from './components/MenuSection'
import BiteAnatomy from './components/BiteAnatomy'
import MascotSection from './components/MascotSection'
import FullMenuPage from './components/FullMenuPage'
import AdminPage from './components/AdminPage'
import Footer from './components/Footer'

function normalizePath(pathname) {
  const clean = pathname.replace(/\/+$/, '') || '/'
  if (clean === '/menu') return '/menu'
  if (clean === '/admin') return '/admin'
  return '/'
}

export default function App() {
  const lenisRef = useRef(null)
  const pendingScrollRef = useRef(null)

  const [currentPath, setCurrentPath] = useState(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/',
  )

  const [menuItems, setMenuItems] = useState(() => getFallbackMenuItems())
  const [shopControl, setShopControl] = useState(() => loadShopControl())
  const [zomatoUrl, setZomatoUrl] = useState(() => loadZomatoShopUrl())
  const [nowTick, setNowTick] = useState(() => new Date())

  const [authState, setAuthState] = useState({
    loading: isSupabaseConfigured,
    user: null,
    isAdmin: false,
  })

  const shopStatus = evaluateShopStatus(shopControl, nowTick)

  const syncFromSupabase = useCallback(async () => {
    if (!isSupabaseConfigured) return
    try {
      const [items, settings] = await Promise.all([
        fetchMenuItems(),
        fetchShopSettings(),
      ])
      if (items.length > 0) {
        setMenuItems(items)
      }
      if (settings) {
        setShopControl(settings.control)
        saveShopControl(settings.control)
        setZomatoUrl(settings.zomatoUrl)
        saveZomatoShopUrl(settings.zomatoUrl)
      }
    } catch {
      // Keep cached/fallback data if Supabase is temporarily unreachable
    }
  }, [])

  // Initial fetch + Supabase Realtime sync
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return undefined

    let active = true
    const initLoad = async () => {
      try {
        const [items, settings] = await Promise.all([
          fetchMenuItems(),
          fetchShopSettings(),
        ])
        if (!active) return
        if (items.length > 0) setMenuItems(items)
        if (settings) {
          setShopControl(settings.control)
          saveShopControl(settings.control)
          setZomatoUrl(settings.zomatoUrl)
          saveZomatoShopUrl(settings.zomatoUrl)
        }
      } catch {
        // Fallback already populated
      }
    }

    initLoad()

    const channel = supabase
      .channel('vadu-live-updates')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'menu_items' },
        () => {
          syncFromSupabase()
        },
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'shop_settings' },
        () => {
          syncFromSupabase()
        },
      )
      .subscribe()

    return () => {
      active = false
      supabase.removeChannel(channel)
    }
  }, [syncFromSupabase])

  // Auth session & admin allowlist check
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return undefined

    let active = true

    const verifySession = async (sessionUser) => {
      if (!sessionUser) {
        if (active) {
          setAuthState({ loading: false, user: null, isAdmin: false })
        }
        return
      }
      try {
        const isAdmin = await checkIsAdminUser(sessionUser.id)
        if (active) {
          setAuthState({ loading: false, user: sessionUser, isAdmin })
        }
      } catch {
        if (active) {
          setAuthState({ loading: false, user: sessionUser, isAdmin: false })
        }
      }
    }

    supabase.auth.getUser().then(({ data }) => {
      verifySession(data?.user ?? null)
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      verifySession(session?.user ?? null)
    })

    return () => {
      active = false
      subscription.unsubscribe()
    }
  }, [])

  // Periodic clock tick for automatic 10 AM open / 11 PM close transitions
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date()
      setNowTick(now)

      setShopControl((prev) => {
        if (
          prev.mode === 'manual_open' &&
          prev.autoCloseAt &&
          now.getTime() >= prev.autoCloseAt
        ) {
          const reverted = { mode: 'auto', autoCloseAt: null }
          saveShopControl(reverted)
          if (authState.isAdmin && isSupabaseConfigured) {
            saveShopSettings(reverted).catch(() => {})
          }
          return reverted
        }
        return prev
      })
    }, 15_000)

    return () => clearInterval(interval)
  }, [authState.isAdmin])

  const handleToggleShop = async () => {
    const now = new Date()
    const currentStatus = evaluateShopStatus(shopControl, now)
    const nextControl = computeNextControlForToggle(currentStatus.isOpen, now)

    const saved = await saveShopSettings({
      mode: nextControl.mode,
      autoCloseAt: nextControl.autoCloseAt,
    })
    saveShopControl(saved.control)
    setShopControl(saved.control)
    setNowTick(now)
  }

  const handleResetAutoSchedule = async () => {
    const saved = await saveShopSettings({ mode: 'auto', autoCloseAt: null })
    saveShopControl(saved.control)
    setShopControl(saved.control)
    setNowTick(new Date())
  }

  const handleSaveZomatoUrl = async (nextUrl) => {
    const saved = await saveShopSettings({ zomatoUrl: nextUrl })
    saveZomatoShopUrl(saved.zomatoUrl)
    setZomatoUrl(saved.zomatoUrl)
  }

  const handleResetZomatoUrl = async () => {
    const saved = await saveShopSettings({ zomatoUrl: DEFAULT_ZOMATO_URL })
    saveZomatoShopUrl(saved.zomatoUrl)
    setZomatoUrl(saved.zomatoUrl)
  }

  const handleCreateMenuItem = async (payload) => {
    await createMenuItem(payload)
    await syncFromSupabase()
  }

  const handleUpdateMenuItem = async (dbId, payload) => {
    await updateMenuItem(dbId, payload)
    await syncFromSupabase()
  }

  const handleDeleteMenuItem = async (dbId) => {
    await deleteMenuItem(dbId)
    await syncFromSupabase()
  }

  // Lenis Smooth Scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
    })
    lenisRef.current = lenis

    let rafId = 0

    function raf(time) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }

    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  useEffect(() => {
    const handlePopState = () => {
      pendingScrollRef.current = null
      setCurrentPath(normalizePath(window.location.pathname))
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const scrollToElement = (selector) => {
    const target = document.querySelector(selector)
    if (!target) return

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -72 })
    } else {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  useEffect(() => {
    const lenis = lenisRef.current
    if (lenis) {
      lenis.resize()
    }

    const pendingTarget = pendingScrollRef.current
    pendingScrollRef.current = null

    if (pendingTarget && pendingTarget !== '#home') {
      const frame = requestAnimationFrame(() => {
        scrollToElement(pendingTarget)
      })
      return () => cancelAnimationFrame(frame)
    }

    if (lenis) {
      lenis.scrollTo(0, { immediate: true })
    } else {
      window.scrollTo(0, 0)
    }
    return undefined
  }, [currentPath])

  const navigateToPath = (path) => {
    pendingScrollRef.current = null
    if (currentPath !== path) {
      window.history.pushState({}, '', path)
      setCurrentPath(path)
      return
    }
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0)
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const scrollToSection = (selector) => {
    if (selector === '/menu') {
      navigateToPath('/menu')
      return
    }

    if (selector === '/admin') {
      navigateToPath('/admin')
      return
    }

    if (currentPath !== '/') {
      pendingScrollRef.current = selector
      window.history.pushState({}, '', '/')
      setCurrentPath('/')
      return
    }

    if (selector === '#home') {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0)
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
      return
    }

    scrollToElement(selector)
  }

  return (
    <div className="min-h-screen text-chai flex flex-col">
      <Navbar
        onNavigate={scrollToSection}
        currentPath={currentPath}
        zomatoUrl={zomatoUrl}
      />

      <main className="flex-1 pt-[73px] sm:pt-[69px]">
        {currentPath === '/admin' ? (
          <AdminPage
            authState={authState}
            shopStatus={shopStatus}
            onToggleShop={handleToggleShop}
            onResetAuto={handleResetAutoSchedule}
            zomatoUrl={zomatoUrl}
            onSaveZomatoUrl={handleSaveZomatoUrl}
            onResetZomatoUrl={handleResetZomatoUrl}
            menuItems={menuItems}
            onCreateMenuItem={handleCreateMenuItem}
            onUpdateMenuItem={handleUpdateMenuItem}
            onDeleteMenuItem={handleDeleteMenuItem}
            onBackHome={() => scrollToSection('#home')}
            onOpenFullMenu={() => navigateToPath('/menu')}
          />
        ) : currentPath === '/menu' ? (
          <FullMenuPage
            menuItems={menuItems}
            onBackHome={() => scrollToSection('#home')}
            zomatoUrl={zomatoUrl}
          />
        ) : (
          <>
            <Hero
              onExploreMenu={() => navigateToPath('/menu')}
              shopStatus={shopStatus}
              zomatoUrl={zomatoUrl}
            />

            <MenuSection
              menuItems={menuItems}
              onOpenFullMenu={() => navigateToPath('/menu')}
              zomatoUrl={zomatoUrl}
            />

            <BiteAnatomy />

            <MascotSection />
          </>
        )}
      </main>

      <Footer onNavigate={scrollToSection} />
    </div>
  )
}
