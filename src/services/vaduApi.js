import { DEFAULT_ZOMATO_URL, MENU_ITEMS } from '../data/menu'
import { supabase } from '../lib/supabase'

function requireSupabase() {
  if (!supabase) {
    throw new Error(
      'Supabase is not configured. Check VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY.',
    )
  }
  return supabase
}

function slugify(text) {
  return (text || 'dish')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

export function mapMenuRowToUi(row) {
  return {
    dbId: row.id,
    id: row.slug || String(row.id),
    slug: row.slug,
    name: row.name,
    category: row.category,
    price: Number(row.price),
    tag: row.tag || 'Freshly Made',
    spice: Number(row.spice ?? 1),
    description: row.description || '',
    image: row.image || '/images/regular-vadapav.png',
    imageClass: row.image_class || 'object-contain scale-[1.25]',
    highlights: Array.isArray(row.highlights) ? row.highlights : [],
    isTopSeller: Boolean(row.is_top_seller),
    isNew: Boolean(row.is_new),
    isAvailable: row.is_available !== false,
    sortOrder: Number(row.sort_order ?? 100),
    zomatoUrl: row.zomato_url || '',
    topSellerBadge: row.is_top_seller ? '#1 Most Ordered' : undefined,
  }
}

export function getFallbackMenuItems() {
  return MENU_ITEMS.map((item, idx) => ({
    ...item,
    dbId: null,
    slug: item.id,
    highlights: item.highlights || [],
    isTopSeller: item.topSellerRank === 1,
    isNew: Boolean(item.isNew),
    isAvailable: true,
    sortOrder: (idx + 1) * 10,
    zomatoUrl: '',
  }))
}

export async function fetchMenuItems() {
  const client = requireSupabase()
  const { data, error } = await client
    .from('menu_items')
    .select('*')
    .order('sort_order', { ascending: true })
    .order('id', { ascending: true })

  if (error) throw error
  return (data || []).map(mapMenuRowToUi)
}

export async function createMenuItem(payload) {
  const client = requireSupabase()

  if (payload.isTopSeller) {
    const { error: clearErr } = await client
      .from('menu_items')
      .update({ is_top_seller: false })
      .eq('is_top_seller', true)
    if (clearErr) throw clearErr
  }

  const uniqueSlug = `${slugify(payload.name)}-${Date.now().toString(36).slice(-4)}`

  const rowToInsert = {
    slug: uniqueSlug,
    name: payload.name.trim(),
    category: payload.category,
    price: Number(payload.price),
    tag: (payload.tag || 'Freshly Made').trim(),
    spice: Number(payload.spice ?? 1),
    description: (payload.description || '').trim(),
    image: payload.image || '/images/regular-vadapav.png',
    image_class: payload.imageClass || 'object-contain scale-[1.25]',
    highlights: Array.isArray(payload.highlights) ? payload.highlights : [],
    is_top_seller: Boolean(payload.isTopSeller),
    is_new: Boolean(payload.isNew),
    is_available: payload.isAvailable !== false,
    sort_order: Number(payload.sortOrder ?? 120),
    zomato_url: payload.zomatoUrl ? payload.zomatoUrl.trim() : null,
  }

  const { data, error } = await client
    .from('menu_items')
    .insert(rowToInsert)
    .select('*')
    .single()

  if (error) throw error
  return mapMenuRowToUi(data)
}

export async function updateMenuItem(dbId, payload) {
  const client = requireSupabase()

  if (payload.isTopSeller) {
    const { error: clearErr } = await client
      .from('menu_items')
      .update({ is_top_seller: false })
      .neq('id', dbId)
      .eq('is_top_seller', true)
    if (clearErr) throw clearErr
  }

  const updates = {}
  if (payload.name !== undefined) updates.name = payload.name.trim()
  if (payload.category !== undefined) updates.category = payload.category
  if (payload.price !== undefined) updates.price = Number(payload.price)
  if (payload.tag !== undefined) updates.tag = payload.tag.trim()
  if (payload.spice !== undefined) updates.spice = Number(payload.spice)
  if (payload.description !== undefined) {
    updates.description = payload.description.trim()
  }
  if (payload.image !== undefined) updates.image = payload.image
  if (payload.imageClass !== undefined) updates.image_class = payload.imageClass
  if (payload.highlights !== undefined) updates.highlights = payload.highlights
  if (payload.isTopSeller !== undefined) {
    updates.is_top_seller = Boolean(payload.isTopSeller)
  }
  if (payload.isNew !== undefined) updates.is_new = Boolean(payload.isNew)
  if (payload.isAvailable !== undefined) {
    updates.is_available = Boolean(payload.isAvailable)
  }
  if (payload.sortOrder !== undefined) {
    updates.sort_order = Number(payload.sortOrder)
  }
  if (payload.zomatoUrl !== undefined) {
    updates.zomato_url = payload.zomatoUrl ? payload.zomatoUrl.trim() : null
  }

  const { data, error } = await client
    .from('menu_items')
    .update(updates)
    .eq('id', dbId)
    .select('*')
    .single()

  if (error) throw error
  return mapMenuRowToUi(data)
}

export async function deleteMenuItem(dbId) {
  const client = requireSupabase()
  const { error } = await client.from('menu_items').delete().eq('id', dbId)
  if (error) throw error
}

export async function uploadDishImage(file) {
  const client = requireSupabase()
  const ext = (file.name.split('.').pop() || 'png').toLowerCase()
  const safeBase = slugify(file.name.replace(/\.[^.]+$/, ''))
  const filePath = `dishes/${safeBase}-${Date.now()}.${ext}`

  const { error: uploadError } = await client.storage
    .from('menu-images')
    .upload(filePath, file, { upsert: true })

  if (uploadError) throw uploadError

  const { data } = client.storage.from('menu-images').getPublicUrl(filePath)
  return data.publicUrl
}

export async function fetchShopSettings() {
  const client = requireSupabase()
  const { data, error } = await client
    .from('shop_settings')
    .select('mode, auto_close_at, zomato_url')
    .eq('id', 1)
    .maybeSingle()

  if (error) throw error
  if (!data) {
    return {
      control: { mode: 'auto', autoCloseAt: null },
      zomatoUrl: DEFAULT_ZOMATO_URL,
    }
  }

  return {
    control: {
      mode: data.mode || 'auto',
      autoCloseAt: data.auto_close_at
        ? new Date(data.auto_close_at).getTime()
        : null,
    },
    zomatoUrl: data.zomato_url || DEFAULT_ZOMATO_URL,
  }
}

export async function saveShopSettings({ mode, autoCloseAt, zomatoUrl }) {
  const client = requireSupabase()

  const payload = { id: 1 }
  if (mode !== undefined) payload.mode = mode
  if (autoCloseAt !== undefined) {
    payload.auto_close_at = autoCloseAt
      ? new Date(autoCloseAt).toISOString()
      : null
  }
  if (zomatoUrl !== undefined) payload.zomato_url = zomatoUrl

  const { data, error } = await client
    .from('shop_settings')
    .upsert(payload, { onConflict: 'id' })
    .select('mode, auto_close_at, zomato_url')
    .single()

  if (error) throw error

  return {
    control: {
      mode: data.mode,
      autoCloseAt: data.auto_close_at
        ? new Date(data.auto_close_at).getTime()
        : null,
    },
    zomatoUrl: data.zomato_url || DEFAULT_ZOMATO_URL,
  }
}

export async function checkIsAdminUser(userId) {
  const client = requireSupabase()
  const { data, error } = await client
    .from('admin_users')
    .select('user_id, email')
    .eq('user_id', userId)
    .maybeSingle()

  if (error) throw error
  return Boolean(data)
}
