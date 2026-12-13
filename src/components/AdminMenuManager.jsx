import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  Check,
  Crown,
  Eye,
  EyeOff,
  Loader2,
  Pencil,
  Plus,
  Search,
  Sparkles,
  Trash2,
  Upload,
  X,
} from 'lucide-react'
import {
  DISH_CATEGORIES,
  IMAGE_SCALE_PRESETS,
  LOCAL_IMAGE_PRESETS,
} from '../data/menu'
import { uploadDishImage } from '../services/vaduApi'
import { normalizeExternalUrl } from '../utils/zomatoLink'

const EMPTY_FORM = {
  name: '',
  category: 'Vada Pavs',
  price: 50,
  tag: 'Freshly Made',
  spice: 1,
  description: '',
  image: '/images/regular-vadapav.png',
  imageClass: 'object-contain scale-[1.28]',
  highlightsText: '',
  isTopSeller: false,
  isNew: false,
  isAvailable: true,
  sortOrder: 120,
  zomatoUrl: '',
}

function QuickPriceRow({ item, onSavePrice }) {
  const [priceDraft, setPriceDraft] = useState(String(item.price))
  const [syncedPrice, setSyncedPrice] = useState(item.price)
  const [saving, setSaving] = useState(false)
  const [justSaved, setJustSaved] = useState(false)

  if (item.price !== syncedPrice) {
    setSyncedPrice(item.price)
    setPriceDraft(String(item.price))
  }

  const parsedPrice = Number(priceDraft)
  const isDirty =
    priceDraft.trim() !== '' &&
    !Number.isNaN(parsedPrice) &&
    parsedPrice >= 0 &&
    parsedPrice !== item.price

  const handleApply = async () => {
    if (!isDirty || saving) return
    setSaving(true)
    try {
      await onSavePrice(item.dbId, parsedPrice)
      setJustSaved(true)
      setTimeout(() => setJustSaved(false), 1800)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="flex items-center gap-1.5">
      <div className="relative flex items-center">
        <span className="pointer-events-none absolute left-2.5 text-xs font-extrabold text-chai/60">
          ₹
        </span>
        <input
          type="number"
          min="0"
          step="1"
          value={priceDraft}
          onChange={(e) => setPriceDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault()
              handleApply()
            }
          }}
          aria-label={`Price for ${item.name}`}
          className="w-20 rounded-xl bg-cream/80 border-2 border-chai/15 pl-6 pr-2 py-1.5 text-sm font-extrabold text-chai focus:outline-none focus:border-golden"
        />
      </div>

      {isDirty && (
        <button
          type="button"
          onClick={handleApply}
          disabled={saving}
          className="rounded-xl bg-golden px-2.5 py-1.5 text-xs font-extrabold text-chai border-b-2 border-amber-700 hover:bg-amber-400 active:border-b-0 cursor-pointer disabled:opacity-60"
        >
          {saving ? '...' : 'Save'}
        </button>
      )}

      {justSaved && !isDirty && (
        <span className="inline-flex items-center gap-0.5 text-xs font-extrabold text-chutney">
          <Check className="h-3.5 w-3.5" />
        </span>
      )}
    </div>
  )
}

export default function AdminMenuManager({
  menuItems,
  onCreateItem,
  onUpdateItem,
  onDeleteItem,
}) {
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingItem, setEditingItem] = useState(null)
  const [form, setForm] = useState(EMPTY_FORM)
  const [formError, setFormError] = useState('')
  const [saving, setSaving] = useState(false)
  const [uploadingImg, setUploadingImg] = useState(false)
  const [confirmDeleteId, setConfirmDeleteId] = useState(null)
  const [actionMessage, setActionMessage] = useState('')

  useEffect(() => {
    if (!modalOpen) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') setModalOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [modalOpen])

  const notify = (msg) => {
    setActionMessage(msg)
    setTimeout(() => setActionMessage(''), 3000)
  }

  const openCreateModal = () => {
    setEditingItem(null)
    setForm({
      ...EMPTY_FORM,
      sortOrder: (menuItems.length + 1) * 10,
    })
    setFormError('')
    setModalOpen(true)
  }

  const openEditModal = (item) => {
    setEditingItem(item)
    setForm({
      name: item.name,
      category: item.category,
      price: item.price,
      tag: item.tag,
      spice: item.spice ?? 1,
      description: item.description || '',
      image: item.image || '/images/regular-vadapav.png',
      imageClass: item.imageClass || 'object-contain scale-[1.28]',
      highlightsText: (item.highlights || []).join(', '),
      isTopSeller: Boolean(item.isTopSeller),
      isNew: Boolean(item.isNew),
      isAvailable: item.isAvailable !== false,
      sortOrder: item.sortOrder ?? 100,
      zomatoUrl: item.zomatoUrl || '',
    })
    setFormError('')
    setModalOpen(true)
  }

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploadingImg(true)
    setFormError('')
    try {
      const publicUrl = await uploadDishImage(file)
      setForm((prev) => ({
        ...prev,
        image: publicUrl,
        imageClass: 'object-cover',
      }))
    } catch (err) {
      setFormError(err.message || 'Could not upload image.')
    } finally {
      setUploadingImg(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setFormError('')

    if (!form.name.trim()) {
      setFormError('Dish name is required.')
      return
    }
    const numericPrice = Number(form.price)
    if (Number.isNaN(numericPrice) || numericPrice < 0) {
      setFormError('Enter a valid non-negative price.')
      return
    }

    let normalizedDishZomato = ''
    if (form.zomatoUrl.trim()) {
      const res = normalizeExternalUrl(form.zomatoUrl)
      if (!res.valid) {
        setFormError(`Zomato Link: ${res.reason}`)
        return
      }
      normalizedDishZomato = res.url
    }

    const highlights = form.highlightsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)

    const payload = {
      name: form.name,
      category: form.category,
      price: numericPrice,
      tag: form.tag || 'Freshly Made',
      spice: Number(form.spice),
      description: form.description,
      image: form.image.trim() || '/images/regular-vadapav.png',
      imageClass: form.imageClass,
      highlights,
      isTopSeller: form.isTopSeller,
      isNew: form.isNew,
      isAvailable: form.isAvailable,
      sortOrder: Number(form.sortOrder) || 100,
      zomatoUrl: normalizedDishZomato,
    }

    setSaving(true)
    try {
      if (editingItem?.dbId) {
        await onUpdateItem(editingItem.dbId, payload)
        notify(`Updated "${payload.name}" in Supabase!`)
      } else {
        await onCreateItem(payload)
        notify(`Added "${payload.name}" to menu!`)
      }
      setModalOpen(false)
    } catch (err) {
      setFormError(err.message || 'Failed to save dish.')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (item) => {
    try {
      await onDeleteItem(item.dbId)
      setConfirmDeleteId(null)
      notify(`Deleted "${item.name}".`)
    } catch (err) {
      setFormError(err.message || 'Delete failed.')
    }
  }

  const visibleRows = menuItems.filter((item) => {
    const matchCat =
      categoryFilter === 'All' || item.category === categoryFilter
    const q = search.trim().toLowerCase()
    const matchSearch =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.tag.toLowerCase().includes(q)
    return matchCat && matchSearch
  })

  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 24, delay: 0.16 }}
      className="mt-8 rounded-[2rem] bg-white border-2 border-chai/12 p-6 sm:p-8 shadow-sm"
    >
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-chai">
              Menu Items Manager
            </h2>
            <span className="rounded-full bg-butter border border-chai/10 px-3 py-0.5 text-xs font-extrabold text-chai">
              {menuItems.length} dishes
            </span>
          </div>
          <p className="mt-1 text-xs sm:text-sm text-chai/75">
            Add new dishes, update prices inline, switch the #1 Top Seller, or
            remove items — synced live with Supabase.
          </p>
        </div>

        <motion.button
          type="button"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.96 }}
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 rounded-2xl bg-chilli px-5 py-3 text-sm font-extrabold text-white border-b-4 border-rose-800 hover:bg-rose-600 active:border-b-0 active:translate-y-0.5 transition-all cursor-pointer shadow-xs"
        >
          <Plus className="h-4 w-4 stroke-[2.75]" />
          <span>Add New Dish</span>
        </motion.button>
      </div>

      {/* Feedback Banner */}
      <AnimatePresence>
        {actionMessage && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-4 rounded-2xl bg-emerald-50 border border-chutney/35 px-4 py-2.5 text-xs sm:text-sm font-bold text-chutney"
          >
            {actionMessage}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search & Category Filter */}
      <div className="mt-6 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative w-full md:max-w-xs">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-chai/45" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter dishes..."
            aria-label="Filter admin menu list"
            className="w-full rounded-2xl bg-cream/70 border-2 border-chai/10 pl-10 pr-4 py-2.5 text-sm font-semibold text-chai placeholder:text-chai/45 focus:outline-none focus:border-golden"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {['All', ...DISH_CATEGORIES].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                categoryFilter === cat
                  ? 'bg-chai text-cream'
                  : 'bg-butter text-chai/75 hover:text-chai'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Dish Rows */}
      <div className="mt-6 space-y-3">
        {visibleRows.length === 0 ? (
          <div className="rounded-2xl bg-cream/60 border border-dashed border-chai/15 py-10 text-center text-sm font-semibold text-chai/65">
            No dishes match your filter.
          </div>
        ) : (
          visibleRows.map((item) => (
            <div
              key={item.dbId ?? item.id}
              className={`rounded-2xl border-2 p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors ${
                item.isAvailable
                  ? 'bg-cream/40 border-chai/10'
                  : 'bg-stone-100/80 border-chai/10 opacity-75'
              }`}
            >
              {/* Left Thumbnail + Details */}
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl bg-butter/80 p-1.5 border border-chai/10">
                  <img
                    src={item.image}
                    alt={item.name}
                    className={`h-full w-full mix-blend-multiply ${item.imageClass}`}
                  />
                </div>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <h3 className="font-display text-lg sm:text-xl font-extrabold text-chai truncate">
                      {item.name}
                    </h3>

                    {item.isTopSeller && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-golden px-2.5 py-0.5 text-[10px] font-extrabold text-chai">
                        <Crown className="h-3 w-3 text-chilli" />
                        <span>#1 Top Seller</span>
                      </span>
                    )}

                    {item.isNew && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-chilli/15 px-2.5 py-0.5 text-[10px] font-extrabold text-chilli">
                        <Sparkles className="h-3 w-3" />
                        <span>New</span>
                      </span>
                    )}

                    {!item.isAvailable && (
                      <span className="rounded-full bg-chai/15 px-2.5 py-0.5 text-[10px] font-extrabold text-chai/70">
                        Hidden
                      </span>
                    )}
                  </div>

                  <p className="mt-0.5 text-xs font-semibold text-chai/65">
                    {item.category} · {item.tag} · Spice {item.spice}/3
                  </p>
                </div>
              </div>

              {/* Right Quick Price + Actions */}
              <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2.5">
                <QuickPriceRow
                  item={item}
                  onSavePrice={async (dbId, nextPrice) => {
                    await onUpdateItem(dbId, { price: nextPrice })
                    notify(`Updated ${item.name} price to ₹${nextPrice}`)
                  }}
                />

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    title={
                      item.isAvailable
                        ? 'Hide from website'
                        : 'Show on website'
                    }
                    aria-label={
                      item.isAvailable
                        ? `Hide ${item.name}`
                        : `Show ${item.name}`
                    }
                    onClick={async () => {
                      await onUpdateItem(item.dbId, {
                        isAvailable: !item.isAvailable,
                      })
                      notify(
                        `${item.name} is now ${!item.isAvailable ? 'visible' : 'hidden'}.`,
                      )
                    }}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white border border-chai/15 text-chai hover:border-golden transition-colors cursor-pointer"
                  >
                    {item.isAvailable ? (
                      <Eye className="h-4 w-4 text-chutney" />
                    ) : (
                      <EyeOff className="h-4 w-4 text-chai/45" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => openEditModal(item)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-white border border-chai/15 px-3 py-2 text-xs font-bold text-chai hover:border-golden transition-colors cursor-pointer"
                  >
                    <Pencil className="h-3.5 w-3.5 text-chilli" />
                    <span>Edit</span>
                  </button>

                  {confirmDeleteId === item.dbId ? (
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleDelete(item)}
                        className="rounded-xl bg-chilli px-3 py-2 text-xs font-extrabold text-white hover:bg-rose-700 cursor-pointer"
                      >
                        Confirm
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="rounded-xl bg-butter px-2.5 py-2 text-xs font-bold text-chai cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      aria-label={`Delete ${item.name}`}
                      onClick={() => setConfirmDeleteId(item.dbId)}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white border border-chai/15 text-chai/50 hover:border-chilli/50 hover:text-chilli transition-colors cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add / Edit Dish Modal */}
      <AnimatePresence>
        {modalOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={editingItem ? 'Edit dish' : 'Add new dish'}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setModalOpen(false)}
              className="fixed inset-0 bg-chai/45 backdrop-blur-xs"
            />

            <motion.div
              data-lenis-prevent
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ type: 'spring', stiffness: 320, damping: 26 }}
              className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[2rem] bg-cream border-2 border-chai/15 p-5 sm:p-7 shadow-2xl"
            >
              <div className="flex items-center justify-between gap-3 border-b border-chai/10 pb-4">
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-chai">
                  {editingItem ? `Edit ${editingItem.name}` : 'Add New Dish'}
                </h3>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Close modal"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-butter text-chai hover:bg-golden/40 cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wider text-chai/70 mb-1.5">
                      Dish Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, name: e.target.value }))
                      }
                      placeholder="e.g., Masala Cheese Vada Pav"
                      className="w-full rounded-xl bg-white border-2 border-chai/12 px-3.5 py-2.5 text-sm font-semibold text-chai focus:outline-none focus:border-golden"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wider text-chai/70 mb-1.5">
                      Category *
                    </label>
                    <select
                      value={form.category}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, category: e.target.value }))
                      }
                      className="w-full rounded-xl bg-white border-2 border-chai/12 px-3.5 py-2.5 text-sm font-semibold text-chai focus:outline-none focus:border-golden"
                    >
                      {DISH_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wider text-chai/70 mb-1.5">
                      Price (₹) *
                    </label>
                    <input
                      type="number"
                      min="0"
                      step="1"
                      required
                      value={form.price}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, price: e.target.value }))
                      }
                      className="w-full rounded-xl bg-white border-2 border-chai/12 px-3.5 py-2.5 text-sm font-semibold text-chai focus:outline-none focus:border-golden"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wider text-chai/70 mb-1.5">
                      Tag Pill
                    </label>
                    <input
                      type="text"
                      value={form.tag}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, tag: e.target.value }))
                      }
                      placeholder="e.g., OG Classic, 60 ml Cutting"
                      className="w-full rounded-xl bg-white border-2 border-chai/12 px-3.5 py-2.5 text-sm font-semibold text-chai focus:outline-none focus:border-golden"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wider text-chai/70 mb-1.5">
                      Spice Level
                    </label>
                    <select
                      value={form.spice}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, spice: Number(e.target.value) }))
                      }
                      className="w-full rounded-xl bg-white border-2 border-chai/12 px-3.5 py-2.5 text-sm font-semibold text-chai focus:outline-none focus:border-golden"
                    >
                      <option value={0}>0 — Cozy Sip (No Spice)</option>
                      <option value={1}>1 — Mild</option>
                      <option value={2}>2 — Medium Street Kick</option>
                      <option value={3}>3 — Fiery Hot</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wider text-chai/70 mb-1.5">
                      Sort Order
                    </label>
                    <input
                      type="number"
                      value={form.sortOrder}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, sortOrder: e.target.value }))
                      }
                      className="w-full rounded-xl bg-white border-2 border-chai/12 px-3.5 py-2.5 text-sm font-semibold text-chai focus:outline-none focus:border-golden"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-extrabold uppercase tracking-wider text-chai/70 mb-1.5">
                    Description
                  </label>
                  <textarea
                    rows={2}
                    value={form.description}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, description: e.target.value }))
                    }
                    placeholder="Short appetizing food description..."
                    className="w-full rounded-xl bg-white border-2 border-chai/12 px-3.5 py-2.5 text-sm font-semibold text-chai focus:outline-none focus:border-golden"
                  />
                </div>

                {/* Image Picker + Upload */}
                <div className="rounded-2xl bg-butter/70 border border-chai/10 p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-chai">
                      Dish Image
                    </span>

                    <label className="inline-flex items-center gap-1.5 rounded-xl bg-chai px-3.5 py-1.5 text-xs font-bold text-cream hover:bg-chai/90 cursor-pointer">
                      {uploadingImg ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <Upload className="h-3.5 w-3.5 text-golden" />
                      )}
                      <span>
                        {uploadingImg ? 'Uploading...' : 'Upload Photo'}
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="sr-only"
                      />
                    </label>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-white border border-chai/10 p-1.5">
                      <img
                        src={form.image}
                        alt="Preview"
                        className={`h-full w-full mix-blend-multiply ${form.imageClass}`}
                      />
                    </div>

                    <div className="flex-1 space-y-2">
                      <input
                        type="text"
                        value={form.image}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, image: e.target.value }))
                        }
                        placeholder="/images/regular-vadapav.png or https://..."
                        className="w-full rounded-xl bg-white border border-chai/15 px-3 py-2 text-xs font-semibold text-chai focus:outline-none focus:border-golden"
                      />

                      <select
                        value={form.imageClass}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, imageClass: e.target.value }))
                        }
                        aria-label="Image framing preset"
                        className="w-full rounded-xl bg-white border border-chai/15 px-3 py-1.5 text-xs font-semibold text-chai focus:outline-none focus:border-golden"
                      >
                        {IMAGE_SCALE_PRESETS.map((preset) => (
                          <option key={preset.value} value={preset.value}>
                            {preset.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {LOCAL_IMAGE_PRESETS.map((preset) => (
                      <button
                        key={preset.url}
                        type="button"
                        onClick={() =>
                          setForm((p) => ({ ...p, image: preset.url }))
                        }
                        className={`rounded-lg px-2.5 py-1 text-[11px] font-bold border transition-colors cursor-pointer ${
                          form.image === preset.url
                            ? 'bg-chai text-cream border-chai'
                            : 'bg-white text-chai/80 border-chai/10 hover:border-golden'
                        }`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wider text-chai/70 mb-1.5">
                      Combo Highlights (comma-separated)
                    </label>
                    <input
                      type="text"
                      value={form.highlightsText}
                      onChange={(e) =>
                        setForm((p) => ({
                          ...p,
                          highlightsText: e.target.value,
                        }))
                      }
                      placeholder="e.g., 2 Vada Pavs, Fries, Chai"
                      className="w-full rounded-xl bg-white border-2 border-chai/12 px-3.5 py-2 text-xs sm:text-sm font-semibold text-chai focus:outline-none focus:border-golden"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold uppercase tracking-wider text-chai/70 mb-1.5">
                      Custom Zomato Link (optional)
                    </label>
                    <input
                      type="text"
                      value={form.zomatoUrl}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, zomatoUrl: e.target.value }))
                      }
                      placeholder="Blank = uses Store Zomato Link"
                      className="w-full rounded-xl bg-white border-2 border-chai/12 px-3.5 py-2 text-xs sm:text-sm font-semibold text-chai focus:outline-none focus:border-golden"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 pt-1 text-xs sm:text-sm font-bold text-chai">
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.isTopSeller}
                      onChange={(e) =>
                        setForm((p) => ({
                          ...p,
                          isTopSeller: e.target.checked,
                        }))
                      }
                      className="h-4 w-4 accent-chilli"
                    />
                    <span>#1 Top Seller Spotlight</span>
                  </label>

                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.isNew}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, isNew: e.target.checked }))
                      }
                      className="h-4 w-4 accent-golden"
                    />
                    <span>Show in &ldquo;New on Menu&rdquo;</span>
                  </label>

                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.isAvailable}
                      onChange={(e) =>
                        setForm((p) => ({
                          ...p,
                          isAvailable: e.target.checked,
                        }))
                      }
                      className="h-4 w-4 accent-chutney"
                    />
                    <span>Visible on Website</span>
                  </label>
                </div>

                {formError && (
                  <p className="rounded-xl bg-rose-50 border border-chilli/30 px-3.5 py-2 text-xs font-bold text-chilli">
                    {formError}
                  </p>
                )}

                <div className="pt-2 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="rounded-2xl bg-butter px-5 py-2.5 text-sm font-bold text-chai hover:bg-golden/30 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex items-center gap-2 rounded-2xl bg-chilli px-6 py-2.5 text-sm font-extrabold text-white border-b-4 border-rose-800 hover:bg-rose-600 active:border-b-0 active:translate-y-0.5 cursor-pointer disabled:opacity-60"
                  >
                    {saving && <Loader2 className="h-4 w-4 animate-spin" />}
                    <span>
                      {editingItem ? 'Save Changes' : 'Create Dish'}
                    </span>
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.section>
  )
}
