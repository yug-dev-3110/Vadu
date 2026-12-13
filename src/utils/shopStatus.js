export const SHOP_STORAGE_KEY = 'vadu_shop_control_v1'
export const OPEN_HOUR = 10 // 10:00 AM
export const CLOSE_HOUR = 23 // 11:00 PM

const DEFAULT_CONTROL = {
  mode: 'auto',
  autoCloseAt: null,
}

export function loadShopControl() {
  if (typeof window === 'undefined') return DEFAULT_CONTROL

  try {
    const raw = window.localStorage.getItem(SHOP_STORAGE_KEY)
    if (!raw) return DEFAULT_CONTROL
    const parsed = JSON.parse(raw)
    if (
      parsed &&
      (parsed.mode === 'auto' ||
        parsed.mode === 'manual_open' ||
        parsed.mode === 'manual_closed')
    ) {
      return {
        mode: parsed.mode,
        autoCloseAt:
          typeof parsed.autoCloseAt === 'number' ? parsed.autoCloseAt : null,
      }
    }
  } catch {
    // Ignore storage read errors and fall back to auto schedule
  }

  return DEFAULT_CONTROL
}

export function saveShopControl(control) {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(SHOP_STORAGE_KEY, JSON.stringify(control))
  } catch {
    // Ignore storage quota errors
  }
}

export function isWithinScheduledHours(now = new Date()) {
  const hour = now.getHours()
  return hour >= OPEN_HOUR && hour < CLOSE_HOUR
}

export function getNextCloseTimestamp(now = new Date()) {
  const target = new Date(now)
  target.setHours(CLOSE_HOUR, 0, 0, 0)
  if (now.getTime() >= target.getTime()) {
    target.setDate(target.getDate() + 1)
  }
  return target.getTime()
}

export function evaluateShopStatus(control, now = new Date()) {
  const scheduledOpen = isWithinScheduledHours(now)

  if (control.mode === 'manual_closed') {
    return {
      isOpen: false,
      mode: 'manual_closed',
      isManualClosed: true,
      scheduledOpen,
    }
  }

  if (control.mode === 'manual_open') {
    if (control.autoCloseAt && now.getTime() >= control.autoCloseAt) {
      return {
        isOpen: scheduledOpen,
        mode: 'auto',
        isManualClosed: false,
        scheduledOpen,
        expiredOverride: true,
      }
    }

    return {
      isOpen: true,
      mode: 'manual_open',
      isManualClosed: false,
      scheduledOpen,
    }
  }

  return {
    isOpen: scheduledOpen,
    mode: 'auto',
    isManualClosed: false,
    scheduledOpen,
  }
}

export function computeNextControlForToggle(currentIsOpen, now = new Date()) {
  if (currentIsOpen) {
    // Owner intentionally closes the shop -> pause auto-open at 10 AM until reopened or reset
    return {
      mode: 'manual_closed',
      autoCloseAt: null,
    }
  }

  // Owner opens the shop: if within 10 AM - 11 PM, auto schedule naturally keeps it open and closes at 11 PM.
  // If outside normal hours, stay manually open until the upcoming 11 PM close boundary.
  if (isWithinScheduledHours(now)) {
    return {
      mode: 'auto',
      autoCloseAt: null,
    }
  }

  return {
    mode: 'manual_open',
    autoCloseAt: getNextCloseTimestamp(now),
  }
}
