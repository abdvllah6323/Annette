import { Fragment, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check, ChevronLeft, ChevronRight, MessageCircle, ShieldCheck, ShoppingBag, Star, Truck } from '../icon'
import { COLORS, PRODUCTS, STORE, byId, colOf, naira } from '../data'
import { Btn, Crumb, Heart, Img, Tabs, spring } from '../ui'
import { Grid, Qty } from '../components/Commerce'
import { useStore } from '../store'
import NotFound from './NotFound'

/* 09 slide direction + 11 drag/swipe gallery */
function Gallery({ p }) {
  const shots = [
    { k: `p-${p.id}`, pos: '50% 50%', zoom: false },
    { k: `p-${p.id}`, pos: '30% 45%', zoom: true },
    { k: `col-${p.col}`, pos: undefined, zoom: false }
  ]
  const [[i, dir], set] = useState([0, 0])
  const go = n => set([(n + shots.length) % shots.length, n > i ? 1 : -1])
  const s = shots[i]
  return (
    <div className="lg:sticky lg:top-24">
      <div className="relative aspect-[1/0.9] overflow-hidden rounded-[24px] bg-sunk" tabIndex={0} aria-label="Product images. Use the arrow keys or swipe."
        onKeyDown={e => { if (e.key === 'ArrowRight') go(i + 1); if (e.key === 'ArrowLeft') go(i - 1) }}>
        <AnimatePresence initial={false} custom={dir}>
          <motion.div key={i} custom={dir} className="absolute inset-0 cursor-grab active:cursor-grabbing"
            variants={{ enter: d => ({ x: d >= 0 ? '100%' : '-100%' }), center: { x: 0 }, exit: d => ({ x: d >= 0 ? '-100%' : '100%' }) }}
            initial="enter" animate="center" exit="exit" transition={{ type: 'spring', stiffness: 300, damping: 34 }}
            drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.6}
            onDragEnd={(_, info) => { if (info.offset.x < -60 || info.velocity.x < -400) go(i + 1); else if (info.offset.x > 60 || info.velocity.x > 400) go(i - 1) }}>
            <Img k={s.k} eager={i === 0} sizes="(max-width: 1024px) 100vw, 640px" pos={s.pos} className="pointer-events-none absolute inset-0" imgClass={s.zoom ? 'scale-[1.7]' : ''} />
          </motion.div>
        </AnimatePresence>
        <div className="glass absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5 rounded-full px-2.5 py-2">
          {shots.map((_, j) => <motion.i key={j} animate={{ width: j === i ? 20 : 7 }} transition={spring} className={`block h-[7px] rounded-full transition-colors ${j === i ? 'bg-forest dark:bg-sand' : 'bg-ink/30'}`} />)}
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <div className="flex gap-1.5 sm:gap-2">
          {shots.map((t, j) => (
            <motion.button key={j} whileTap={{ scale: 0.9 }} onClick={() => go(j)} aria-label={`Image ${j + 1}`} aria-current={j === i}
              className={`overflow-hidden rounded-xl border-2 transition-colors ${j === i ? 'border-forest dark:border-sand' : 'border-transparent'}`}>
              <Img k={t.k} sizes="72px" pos={t.pos} className="h-12 w-14 sm:h-14 sm:w-[68px]" imgClass={t.zoom ? 'scale-[1.7]' : ''} />
            </motion.button>
          ))}
        </div>
        <div className="flex gap-1.5">
          {[[-1, ChevronLeft, 'Previous image'], [1, ChevronRight, 'Next image']].map(([d, I, l]) => (
            <motion.button key={d} whileTap={{ scale: 0.86 }} onClick={() => go(i + d)} aria-label={l} className="grid grid-cols-1 h-11 w-11 place-items-center rounded-full border-[1.5px] border-line hover:bg-forest/[.07] dark:hover:bg-white/[.08]"><I size={20} /></motion.button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Product({ id }) {
  const p = byId(id)
  const { add, wish, toggleWish, setPanel } = useStore()
  const [color, setColor] = useState(p?.colors[0])
  const [qty, setQty] = useState(1)
  const [tab, setTab] = useState('d')
  const [added, setAdded] = useState(false)
  const t = useRef()
  if (!p) return <NotFound />
  const col = colOf(p.col)
  const related = PRODUCTS.filter(x => x.col === p.col && x.id !== p.id).slice(0, 4)
  const doAdd = () => { add(p.id, color, qty); setAdded(true); clearTimeout(t.current); t.current = setTimeout(() => setAdded(false), 1800) }

  return (
    <>
      <section className="wrap pb-5 pt-8"><Crumb items={[['Shop', '#shop'], [col.short, `#c-${col.id}`], [p.name]]} /></section>
      <section className="wrap grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
        <Gallery key={p.id} p={p} />
        <div>
          <div className="flex items-start justify-between gap-3">
            <h1 className="text-[32px] lg:text-[44px]">{p.name}</h1>
            <Heart on={wish.has(p.id)} onClick={() => toggleWish(p.id)} label={`Save ${p.name}`} className="glass flex-none" />
          </div>
          <p className="mt-2.5 font-display text-[30px] tabular-nums">{naira(p.price)}</p>
          <div className="mt-2.5 flex items-center gap-2 text-sm text-muted"><span className="flex text-line">{[0, 1, 2, 3, 4].map(n => <Star key={n} size={16} />)}</span>No reviews yet</div>
          <p className="mt-3.5 inline-flex items-center gap-2 text-sm font-medium">
            <i className={`h-2 w-2 rounded-full ${p.out ? 'bg-line' : 'bg-[#2E9E6B] shadow-[0_0_0_4px_rgba(46,158,107,.18)]'}`} />{p.out ? 'Out of stock' : 'In stock'}
          </p>

          <div className="mt-6">
            <b className="mb-2.5 block text-sm">Colour: <span className="font-normal text-muted">{COLORS[color].name}</span></b>
            <div className="flex flex-wrap gap-2.5">
              {p.colors.map(c => (
                <motion.button key={c} whileTap={{ scale: 0.86 }} onClick={() => setColor(c)} aria-pressed={c === color} aria-label={COLORS[c].name}
                  className={`grid h-11 w-11 place-items-center rounded-full border-2 transition-colors ${c === color ? 'border-forest dark:border-sand' : 'border-transparent'}`}>
                  <i className="h-8 w-8 rounded-full border border-black/15 dark:border-white/30" style={{ background: COLORS[c].swatch }} />
                </motion.button>
              ))}
            </div>
          </div>
          <div className="mt-6"><b className="block text-sm">Quantity</b><Qty value={qty} onChange={v => setQty(Math.max(1, Math.min(20, v)))} /></div>

          <div className="mt-6 flex flex-wrap gap-2.5">
            {/* 07 bag to check morph */}
            <Btn className="min-h-[54px] flex-[1_1_180px]" disabled={p.out} onClick={doAdd}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span key={added ? 'y' : 'n'} initial={{ rotate: -90, scale: 0.3, opacity: 0 }} animate={{ rotate: 0, scale: 1, opacity: 1 }} exit={{ rotate: 90, scale: 0.3, opacity: 0 }} transition={spring}>
                  {added ? <Check size={19} /> : <ShoppingBag size={19} />}
                </motion.span>
              </AnimatePresence>
              {p.out ? 'Out of stock' : added ? 'Added to cart' : 'Add to cart'}
            </Btn>
            <Btn variant="tang" magnetic className="min-h-[54px] w-full sm:w-auto sm:flex-[1_1_180px]" disabled={p.out} onClick={() => { add(p.id, color, qty); setPanel('cart') }}>
              Buy now <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Btn>
          </div>

          <div className="glass mt-6 divide-y divide-line/70 rounded-[20px]">
            {[[Truck, <><b>Next-day delivery in Abuja.</b> 3 to 7 business days interstate.</>],
              [ShieldCheck, <>Free delivery on orders of {naira(STORE.freeAt)} and above.</>],
              [MessageCircle, <>Questions about fit? <a className="border-b-[1.5px] border-current font-semibold" href={`https://wa.me/${STORE.wa}`} target="_blank" rel="noopener">Chat on WhatsApp</a></>]].map(([I, txt], j) => (
              <div key={j} className="flex items-center gap-3 px-4 py-3.5 text-sm"><I size={21} strokeWidth={1.7} className="flex-none text-forest dark:text-mint" /><span>{txt}</span></div>
            ))}
          </div>

          <div className="mt-7">
            <Tabs label="Product details" value={tab} onChange={setTab} items={[['d', 'Description'], ['i', 'Additional information']]} />
            <AnimatePresence mode="wait">
              <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.22 }} className="px-1 pt-4 text-[15px] text-muted">
                {tab === 'd' ? (
                  <><p>{p.name}, from our {col.short.toLowerCase()} collection. {p.sun ? 'Tinted lenses for bright days, in a frame that works from morning errands to evening plans.' : 'A clear-lens frame for everyday wear; ask about anti-bluelight lenses when you order.'}</p>
                    <p className="mt-2.5 text-[13px]">Sample description and stock photo. The live site uses the store's own product copy and photography.</p></>
                ) : (
                  <dl className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-2">
                    {[['Collection', col.name], ['Colours', p.colors.map(c => COLORS[c].name).join(', ')], ['Lens', p.sun ? 'Tinted sun lens' : 'Clear lens'], ['Delivery', 'Next day in Abuja, 3 to 7 business days interstate']].map(([a, b]) => <Fragment key={a}><dt className="font-medium text-ink">{a}</dt><dd>{b}</dd></Fragment>)}
                  </dl>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>
      {related.length > 0 && (
        <section className="wrap pt-20">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-[32px] lg:text-[42px]">More from {col.short.toLowerCase()}</h2>
            <a href={`#c-${col.id}`} className="group inline-flex items-center gap-1.5 border-b-[1.5px] border-current pb-0.5 font-semibold">View collection <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" /></a>
          </div>
          <Grid items={related} />
        </section>
      )}
    </>
  )
}
