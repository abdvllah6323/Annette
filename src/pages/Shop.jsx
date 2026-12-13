import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { motion } from 'framer-motion'
import { PRODUCTS, STORE, colOf } from '../data'
import { Btn, Crumb, Img, fine } from '../ui'
import { Grid } from '../components/Commerce'

const TYPES = { all: () => true, sun: p => p.sun, frames: p => !p.sun, premium: p => p.col === 'premium' || p.col === 'titanium' }
const SORTS = { top: (a, b) => b.sold - a.sold, new: (a, b) => a.order - b.order, lo: (a, b) => a.price - b.price, hi: (a, b) => b.price - a.price, az: (a, b) => a.name.localeCompare(b.name) }

/* 10 animated sorting: the grid uses layout animations, so items glide to their new spots */
export default function Shop({ kind, colId }) {
  const col = colId ? colOf(colId) : null
  const title = col ? col.name : kind === 'arrivals' ? 'Just arrived' : 'Shop all'
  const [type, setType] = useState('all')
  const [stock, setStock] = useState(false)
  const [sale, setSale] = useState(false)
  const [sort, setSort] = useState(kind === 'arrivals' ? 'new' : 'top')
  const base = PRODUCTS.filter(p => col ? p.col === col.id : kind === 'arrivals' ? p.isNew : true)
  const items = sale ? [] : base.filter(TYPES[type]).filter(p => !stock || !p.out).sort(SORTS[sort])
  const clear = () => { setType('all'); setStock(false); setSale(false) }
  const chip = (on, onClick, label) => <motion.button key={label} whileTap={{ scale: 0.92 }} className="chip" aria-pressed={on} onClick={onClick}>{label}</motion.button>

  const empty = sale ? (
    <><h3 className="text-2xl">No sale running right now</h3><p className="mb-5 mt-2 text-muted">Sale pieces will show here when there's an offer on.</p><Btn onClick={clear}>Show all styles</Btn></>
  ) : col?.id === 'accessories' ? (
    <><h3 className="text-2xl">Accessories are coming soon</h3><p className="mb-5 mt-2 text-muted">Ask about cases, chains and cleaning kits on WhatsApp.</p><Btn href={`https://wa.me/${STORE.wa}`} target="_blank" rel="noopener">Ask on WhatsApp</Btn></>
  ) : (
    <><h3 className="text-2xl">Nothing matches those filters</h3><p className="mb-5 mt-2 text-muted">Try another filter or clear them.</p><Btn onClick={clear}>Clear filters</Btn></>
  )

  return (
    <>
      {col ? (
        <section className="wrap pt-6">
          <div className="relative overflow-hidden rounded-[28px] bg-forest">
            <Img k={`col-${col.id}`} eager sizes="(max-width: 1240px) 100vw, 1240px" className="absolute inset-0" pos="50% 26%" />
            <div className="absolute inset-0 bg-gradient-to-t from-forest/85 via-forest/20 to-transparent sm:bg-gradient-to-r sm:from-forest/80 sm:via-forest/30" />
            <div className="relative flex min-h-[420px] items-end p-3 sm:min-h-[380px] sm:p-8">
              <div className="glass-ink max-w-xl rounded-[22px] p-5 text-paper sm:p-6">
                <Crumb light items={[['Shop', '#shop'], [col.short]]} />
                <h1 className="text-[30px] sm:text-5xl">{col.name}</h1>
                <p className="mt-2 text-sm text-white/80">{items.length} style{items.length === 1 ? '' : 's'}</p>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className="wrap pb-6 pt-10">
          <Crumb items={[[title]]} />
          <h1 className="text-5xl lg:text-[64px]">{title}</h1>
          <p className="mt-2.5 text-sm text-muted">{items.length} style{items.length === 1 ? '' : 's'}</p>
        </section>
      )}
      <section className="wrap pt-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {!col && [['all', 'All'], ['sun', 'Sunglasses'], ['frames', 'Clear frames'], ['premium', 'Premium']].map(([v, l]) => chip(type === v, () => setType(v), l))}
            {chip(stock, () => setStock(v => !v), 'In stock')}
            {chip(sale, () => setSale(v => !v), 'On sale')}
          </div>
          <label className="relative">
            <span className="sr-only">Sort by</span>
            <select value={sort} onChange={e => setSort(e.target.value)} className="min-h-[44px] appearance-none rounded-full border-[1.5px] border-line bg-white pl-4 pr-10 text-[15px]">
              {[['top', 'Top selling'], ['new', 'Newest'], ['lo', 'Price: low to high'], ['hi', 'Price: high to low'], ['az', 'Name: A to Z']].map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
            <ChevronDown size={16} className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
          </label>
        </div>
        {fine && items.length > 0 && <p className="-mt-2 mb-4 text-[13px] text-muted">Tip: drag any product onto the bag icon to add it.</p>}
        <Grid items={items} empty={empty} />
      </section>
    </>
  )
}
