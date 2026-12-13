import { DEFAULT_ZOMATO_URL } from '../data/menu'

export const ZOMATO_LINK_STORAGE_KEY = 'vadu_zomato_shop_url_v1'

export function normalizeExternalUrl(rawInput) {
  const trimmed = (rawInput ?? '').trim()
  if (!trimmed) {
    return { valid: false, url: '', reason: 'Please enter a website or Zomato link.' }
  }

  if (/^(javascript|data|vbscript|file):/i.test(trimmed)) {
    return {
      valid: false,
      url: '',
      reason: 'Only http:// or https:// links are allowed.',
    }
  }

  let candidate = trimmed
  if (candidate.startsWith('//')) {
    candidate = `https:${candidate}`
  } else if (!/^https?:\/\//i.test(candidate)) {
    candidate = `https://${candidate}`
  }

  try {
    const parsed = new URL(candidate)
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return {
        valid: false,
        url: '',
        reason: 'Only http:// or https:// links are allowed.',
      }
    }
    if (!parsed.hostname || !parsed.hostname.includes('.')) {
      return {
        valid: false,
        url: '',
        reason: 'Enter a valid domain like www.zomato.com/... or www.youtube.com',
      }
    }
    return { valid: true, url: parsed.toString(), reason: '' }
  } catch {
    return {
      valid: false,
      url: '',
      reason: 'That does not look like a valid URL.',
    }
  }
}

export function loadZomatoShopUrl() {
  if (typeof window === 'undefined') return DEFAULT_ZOMATO_URL

  try {
    const stored = window.localStorage.getItem(ZOMATO_LINK_STORAGE_KEY)
    if (!stored) return DEFAULT_ZOMATO_URL
    const result = normalizeExternalUrl(stored)
    return result.valid ? result.url : DEFAULT_ZOMATO_URL
  } catch {
    return DEFAULT_ZOMATO_URL
  }
}

export function saveZomatoShopUrl(url) {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(ZOMATO_LINK_STORAGE_KEY, url)
  } catch {
    // Ignore storage quota errors
  }
}
