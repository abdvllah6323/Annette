import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check, Minus, Plus, Search as SearchIcon, ShoppingBag, Trash2, X } from '../icon'
import { COLORS, PRODUCTS, byId, colOf, naira } from '../data'
import { Btn, Counter, Heart, Img, fine, spring } from '../ui'
import { useStore } from '../store'
import { Drawer } from './Chrome'

/* 06 spotlight, 08 expanding quick add, 10 layout for animated sorting, 11 drag to cart */
export function ProductCard({ p, priority }) {
  const { add, wish, toggleWish } = useStore()
  const [done, setDone] = useState(false)
  const t = useRef()
  const quick = () => { add(p.id); setDone(true); clearTimeout(t.current); t.current = setTimeout(() => setDone(false), 1600) }
  return (
    <motion.article layout="position" initial={{ opacity: 0, y: 16, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.94 }}
      transition={{ layout: { type: 'spring', stiffness: 300, damping: 32 }, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      onPointerMove={e => { if (!fine) return; const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`); e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`) }}
      className="spot group relative flex flex-col overflow-hidden rounded-[20px] border border-line bg-card transition-shadow duration-500 hover:shadow-lift">
      <div draggable={fine && !p.out} onDragStart={e => { e.dataTransfer.setData('text/plain', p.id); e.dataTransfer.effectAllowed = 'copy' }} className={fine && !p.out ? 'cursor-grab active:cursor-grabbing' : ''}>
        <a href={`#p-${p.id}`} tabIndex={-1} aria-hidden="true" className="block">
          <Img k={`p-${p.id}`} sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 300px" eager={priority}
            className="aspect-[4/3.6]" imgClass={`transition-transform duration-700 ease-out group-hover:scale-[1.06] ${p.out ? 'grayscale-[.6]' : ''}`} />
        </a>
      </div>
      {(p.out || p.isNew) && (
        <span className={`absolute left-3 top-3 z-[2] rounded-full px-2.5 py-1 text-[11px] font-bold ${p.out ? 'glass text-muted' : 'bg-tang text-tang-ink'}`}>{p.out ? 'Out of stock' : 'New'}</span>
      )}
      <Heart on={wish.has(p.id)} onClick={() => toggleWish(p.id)} label={`Save ${p.name}`} className="glass absolute right-2.5 top-2.5 z-[2]" />
      <div className="relative z-[2] flex flex-1 flex-col gap-0.5 p-3 sm:p-4">
        <a href={`#p-${p.id}`} className="text-sm font-semibold leading-snug sm:text-[15px]">{p.name}</a>
        <span className="text-[13px] text-muted">{colOf(p.col).short}</span>
        <div className="mt-1.5 flex gap-1.5">{p.colors.map(c => <i key={c} title={COLORS[c].name} className="h-3 w-3 rounded-full border border-black/15 dark:border-white/30" style={{ background: COLORS[c].swatch }} />)}</div>
        <div className="mt-auto flex items-center justify-between gap-2 pt-3">
          <span className="font-display text-lg tabular-nums sm:text-xl">{naira(p.price)}</span>
          <motion.button whileTap={{ scale: 0.88 }} transition={spring} onClick={quick} disabled={p.out} aria-label={p.out ? 'Out of stock' : `Add ${p.name} to cart`}
            className={`flex h-10 items-center gap-2 overflow-hidden whitespace-nowrap rounded-full px-[11px] text-sm font-semibold transition-[max-width,background-color] duration-500 ease-out sm:h-11 sm:px-3 ${done ? 'max-w-10 bg-tang text-tang-ink sm:max-w-[150px]' : 'max-w-10 bg-forest text-sand hover:bg-tang hover:text-tang-ink sm:max-w-11 [@media(hover:hover)]:group-hover:max-w-[150px]'} disabled:bg-sunk2 disabled:text-muted`}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={done ? 'c' : p.out ? 'x' : 'p'} initial={{ rotate: -90, scale: 0.4, opacity: 0 }} animate={{ rotate: 0, scale: 1, opacity: 1 }} exit={{ rotate: 90, scale: 0.4, opacity: 0 }} transition={spring} className="flex-none">
                {done ? <Check size={19} /> : p.out ? <X size={19} /> : <Plus size={19} />}
              </motion.span>
            </AnimatePresence>
            <span className={`hidden transition-opacity sm:inline ${done ? 'opacity-100' : 'opacity-0 [@media(hover:hover)]:group-hover:opacity-100'}`}>{done ? 'Added' : 'Add to cart'}</span>
          </motion.button>
        </div>
      </div>
    </motion.article>
  )
}

export function Grid({ items, empty }) {
  return (
    <motion.div layout className="grid grid-cols-2 gap-2.5 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
      <AnimatePresence mode="popLayout">
        {items.length ? items.map((p, i) => <ProductCard key={p.id} p={p} priority={i < 4} />) : (
          <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="col-span-full rounded-3xl border-[1.5px] border-dashed border-line px-4 py-16 text-center">{empty}</motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

/* 13 animated undo lives in the store; rows collapse on remove and slide back on undo */
export function CartDrawer() {
  const { cart, qty, total, setQty, remove, panel, setPanel, toast, freeAt } = useStore()
  const close = () => setPanel(null)
  const left = freeAt - total
  return (
    <Drawer show={panel === 'cart'} label="Cart" onClose={close}
      head={<h3 className="font-display text-2xl">Your cart {qty > 0 && <span className="font-sans text-sm text-muted">({qty} item{qty > 1 ? 's' : ''})</span>}</h3>}
      foot={cart.length > 0 && (
        <div className="border-t border-line px-6 pb-[calc(18px+env(safe-area-inset-bottom))] pt-4">
          <p className="text-[13px] text-muted">{left > 0 ? <>Add <b className="text-ink">{naira(left)}</b> more for free delivery</> : <b className="text-ink">You get free delivery</b>}</p>
          <div className="mb-4 mt-2 h-1.5 overflow-hidden rounded-full bg-sunk2"><motion.i className="block h-full rounded-full bg-tang" animate={{ width: `${Math.min(100, (total / freeAt) * 100)}%` }} transition={{ type: 'spring', stiffness: 120, damping: 20 }} /></div>
          <div className="mb-3.5 flex items-baseline justify-between"><span>Subtotal</span><Counter to={total} format={naira} duration={0.6} className="font-display text-[26px] tabular-nums" /></div>
          <Btn variant="tang" className="w-full" onClick={() => toast('In the live build, checkout hands off to the Bumpa store')}>Checkout <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" /></Btn>
        </div>
      )}>
      {cart.length ? (
        <ul className="px-6">
          <AnimatePresence initial={false}>
            {cart.map((l, i) => {
              const p = byId(l.id)
              return (
                <motion.li key={`${l.id}-${l.color}`} layout initial={{ opacity: 0, x: 30, height: 0 }} animate={{ opacity: 1, x: 0, height: 'auto' }} exit={{ opacity: 0, x: -40, height: 0 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 32 }} className="overflow-hidden border-b border-line">
                  <div className="grid grid-cols-[84px_minmax(0,1fr)_auto] items-center gap-3.5 py-4">
                    <a href={`#p-${p.id}`} onClick={close}><Img k={`p-${p.id}`} sizes="84px" className="h-[72px] w-[84px] rounded-xl" /></a>
                    <div>
                      <a href={`#p-${p.id}`} onClick={close} className="text-[15px] font-semibold leading-snug">{p.name}</a>
                      <p className="text-[13px] text-muted">{COLORS[l.color].name}</p>
                      <Qty value={l.qty} onChange={v => v < 1 ? remove(i) : setQty(i, v)} small />
                    </div>
                    <div className="text-right">
                      <p className="font-display text-[17px] tabular-nums">{naira(p.price * l.qty)}</p>
                      <motion.button onClick={() => remove(i)} aria-label={`Remove ${p.name} from cart`} title="Remove"
                        whileHover={{ rotate: [0, -14, 11, -6, 0] }} whileTap={{ scale: 0.82 }} transition={{ duration: 0.45 }}
                        className="ml-auto mt-1.5 grid h-10 w-10 place-items-center rounded-full text-muted transition-colors hover:bg-tang/10 hover:text-tang">
                        <Trash2 size={18} strokeWidth={1.8} />
                      </motion.button>
                    </div>
                  </div>
                </motion.li>
              )
            })}
          </AnimatePresence>
        </ul>
      ) : (
        <div className="px-6 py-14 text-center">
          <div className="glass mx-auto mb-5 grid h-24 w-24 place-items-center rounded-full text-forest dark:text-mint"><ShoppingBag size={36} strokeWidth={1.5} /></div>
          <h3 className="text-2xl">Your cart is ready when you are</h3>
          <p className="mb-5 mt-1.5 text-muted">Pick a frame you love and it'll wait here.</p>
          <Btn href="#shop" onClick={close}>Start shopping</Btn>
        </div>
      )}
    </Drawer>
  )
}

export function Qty({ value, onChange, small }) {
  const b = `grid place-items-center rounded-full ${small ? 'h-[34px] w-[34px]' : 'h-12 w-12'}`
  return (
    <div className={`mt-2 inline-flex items-center rounded-full border-[1.5px] border-line ${small ? 'h-[38px]' : 'h-[52px]'}`}>
      <motion.button whileTap={{ scale: 0.8 }} className={b} onClick={() => onChange(value - 1)} aria-label="Fewer"><Minus size={small ? 15 : 17} /></motion.button>
      <span className="relative min-w-[30px] overflow-hidden text-center font-semibold tabular-nums">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={value} className="inline-block" initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -14, opacity: 0 }} transition={spring}>{value}</motion.span>
        </AnimatePresence>
      </span>
      <motion.button whileTap={{ scale: 0.8 }} className={b} onClick={() => onChange(value + 1)} aria-label="More"><Plus size={small ? 15 : 17} /></motion.button>
    </div>
  )
}

export function SearchOverlay() {
  const { panel, setPanel } = useStore()
  const [q, setQ] = useState('')
  const input = useRef(null)
  const show = panel === 'search'
  useEffect(() => { if (show) setTimeout(() => input.current?.focus(), 60) }, [show])
  useEffect(() => { const k = e => e.key === 'Escape' && setPanel(null); if (show) addEventListener('keydown', k); return () => removeEventListener('keydown', k) }, [show])
  const s = q.trim().toLowerCase()
  const hits = PRODUCTS.filter(p => !s || `${p.name} ${colOf(p.col).name}`.toLowerCase().includes(s)).slice(0, 12)
  return (
    <AnimatePresence>
      {show && (
        <motion.div role="dialog" aria-label="Search products" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] overflow-y-auto bg-paper/80 backdrop-blur-2xl backdrop-saturate-150">
          <div className="wrap pb-16 pt-6">
            <motion.div initial={{ y: -14 }} animate={{ y: 0 }} transition={{ type: 'spring', stiffness: 260, damping: 28 }} className="flex items-center gap-3 border-b-2 border-forest pb-2 dark:border-mint/50">
              <SearchIcon size={26} className="flex-none text-forest dark:text-mint" />
              <input ref={input} value={q} onChange={e => setQ(e.target.value)} type="search" placeholder="Search frames, sunnies…" aria-label="Search products"
                className="min-w-0 flex-1 bg-transparent py-1.5 font-display text-[26px] outline-none placeholder:text-muted/70 md:text-[40px]" />
              <button onClick={() => setPanel(null)} aria-label="Close search" className="grid h-11 w-11 place-items-center rounded-full hover:bg-forest/[.07] dark:hover:bg-white/[.08]"><X size={22} /></button>
            </motion.div>
            <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {hits.length ? hits.map((p, i) => (
                <motion.a key={p.id} href={`#p-${p.id}`} onClick={() => setPanel(null)} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.025 }}
                  className="glass flex items-center gap-3.5 rounded-2xl p-2.5 transition-colors hover:bg-card/80">
                  <Img k={`p-${p.id}`} sizes="80px" className="h-16 w-20 flex-none rounded-xl" />
                  <span><b className="block text-[15px] font-semibold">{p.name}</b><span className="text-sm text-muted">{naira(p.price)}</span></span>
                </motion.a>
              )) : <p className="text-muted">Nothing matches “{q}”. Try “cateye” or “aviator”.</p>}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
