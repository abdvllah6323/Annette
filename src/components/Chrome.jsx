import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Heart as HeartIcon, Search, ShoppingBag, User, X, ArrowRight, ChevronRight } from 'lucide-react'
import { COLS, colCount, STORE } from '../data'
import { Mark, ThemeToggle, Wordmark, fine, spring } from '../ui'
import { useStore } from '../store'

const NOTES = [
  <>Next-day delivery within <b className="font-semibold text-tang">Abuja</b></>,
  <>Interstate delivery in 3 to 7 business days after dispatch</>,
  <>Free delivery on orders of <b className="font-semibold text-tang">₦100,000</b> and above</>
]
function Announce() {
  const [i, setI] = useState(0)
  useEffect(() => { const t = setInterval(() => setI(n => (n + 1) % NOTES.length), 3800); return () => clearInterval(t) }, [])
  return (
    <div className="relative h-[38px] overflow-hidden bg-forest text-[13px] text-sand" role="region" aria-label="Store announcements">
      <AnimatePresence initial={false}>
        <motion.p key={i} initial={{ y: 38, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -38, opacity: 0 }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 flex items-center justify-center px-4 text-center"><span>{NOTES[i]}</span></motion.p>
      </AnimatePresence>
    </div>
  )
}

function Badge({ n }) {
  return (
    <AnimatePresence>
      {n > 0 && (
        <motion.span key="b" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={spring}
          className="absolute right-0.5 top-1 grid h-[19px] min-w-[19px] place-items-center rounded-full bg-tang px-1 text-[11px] font-bold text-tang-ink">
          <motion.span key={n} initial={{ y: -8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={spring}>{n}</motion.span>
        </motion.span>
      )}
    </AnimatePresence>
  )
}

const IconBtn = ({ children, className = '', ...p }) => (
  <motion.button whileTap={{ scale: 0.86 }} transition={spring} className={`relative grid h-11 w-11 place-items-center rounded-full transition-colors hover:bg-forest/[.07] dark:hover:bg-white/[.08] ${className}`} {...p}>{children}</motion.button>
)

/* 07 menu to close morph */
function Burger({ open }) {
  return (
    <span className="relative block h-3.5 w-[22px]">
      <motion.i className="absolute left-0 right-0 h-0.5 rounded bg-current" animate={open ? { top: 6, rotate: 45 } : { top: 0, rotate: 0 }} transition={spring} />
      <motion.i className="absolute left-0 right-0 top-1.5 h-0.5 rounded bg-current" animate={{ opacity: open ? 0 : 1, scaleX: open ? 0.2 : 1 }} transition={spring} />
      <motion.i className="absolute left-0 right-0 h-0.5 rounded bg-current" animate={open ? { top: 6, rotate: -45 } : { top: 12, rotate: 0 }} transition={spring} />
    </span>
  )
}

export function Header({ route }) {
  const { qty, wish, panel, setPanel, add, toast } = useStore()
  const [scrolled, setScrolled] = useState(false)
  const [dd, setDd] = useState(false)
  const [drop, setDrop] = useState(false)
  useEffect(() => { const f = () => setScrolled(scrollY > 8); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f) }, [])
  useEffect(() => setDd(false), [route])
  const navCls = on => `rounded-full px-3.5 py-2.5 text-sm font-medium transition-colors ${on ? 'bg-forest text-sand' : 'hover:bg-forest/[.07] dark:hover:bg-white/[.08]'}`
  return (
    <>
      <Announce />
      <header className={`sticky top-0 z-40 border-b transition-[background,border-color,box-shadow] duration-300 ${scrolled ? 'border-white/60 dark:border-white/[.06] bg-paper/70 shadow-[0_8px_30px_-20px_rgba(15,59,46,.5)] backdrop-blur-xl backdrop-saturate-150' : 'border-transparent bg-paper'}`}>
        <div className="wrap grid h-16 grid-cols-[1fr_auto_1fr] items-center lg:h-[72px]">
          <div className="flex items-center gap-1">
            <IconBtn className="lg:hidden" aria-label={panel === 'menu' ? 'Close menu' : 'Open menu'} aria-expanded={panel === 'menu'} onClick={() => setPanel(panel === 'menu' ? null : 'menu')}><Burger open={panel === 'menu'} /></IconBtn>
            <IconBtn className="lg:hidden" aria-label="Search" onClick={() => setPanel('search')}><Search size={21} strokeWidth={1.8} /></IconBtn>
            <a href="#shop" className={`${navCls(route === 'shop')} hidden lg:block`}>Shop all</a>
            <div className="relative hidden lg:block" onMouseEnter={() => fine && setDd(true)} onMouseLeave={() => fine && setDd(false)}>
              <button className={navCls(false) + ' flex items-center gap-1'} aria-expanded={dd} onClick={() => setDd(v => !v)}>
                Collections <motion.span animate={{ rotate: dd ? 180 : 0 }} transition={spring}><ChevronDown size={15} /></motion.span>
              </button>
              <AnimatePresence>
                {dd && (
                  <motion.div initial={{ opacity: 0, y: -8, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -6, scale: 0.98 }} transition={{ duration: 0.22 }}
                    className="glass absolute left-0 top-[calc(100%+8px)] w-[310px] origin-top-left rounded-2xl p-2">
                    {COLS.map(c => (
                      <a key={c.id} href={`#c-${c.id}`} className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm transition-colors hover:bg-card/70">
                        {c.name}<span className="text-muted">{colCount(c.id) || '—'}</span>
                      </a>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            <a href="#about" className={`${navCls(route === 'about')} hidden lg:block`}>About</a>
          </div>
          <a href="#home" className="flex flex-col items-center gap-1 text-forest dark:text-sand" aria-label="Annette Classics home">
            <Mark className="h-[26px] w-[30px] lg:h-[30px] lg:w-[35px]" />
            <Wordmark className="text-[10px] text-ink lg:text-[11px]" />
          </a>
          <div className="flex items-center justify-end gap-0.5">
            <ThemeToggle />
            <IconBtn className="hidden lg:grid" aria-label="Search" onClick={() => setPanel('search')}><Search size={21} strokeWidth={1.8} /></IconBtn>
            <a href="#account" aria-label="Account" className="hidden h-11 w-11 place-items-center rounded-full hover:bg-forest/[.07] dark:hover:bg-white/[.08] lg:grid"><User size={21} strokeWidth={1.8} /></a>
            <a href="#wishlist" aria-label="Wishlist" className="relative hidden h-11 w-11 place-items-center rounded-full hover:bg-forest/[.07] dark:hover:bg-white/[.08] lg:grid"><HeartIcon size={21} strokeWidth={1.8} /><Badge n={wish.size} /></a>
            {/* 11 drop target for dragged products */}
            <motion.button whileTap={{ scale: 0.86 }} animate={{ scale: drop ? 1.18 : 1 }} transition={spring} aria-label="Open cart"
              className={`relative grid h-11 w-11 place-items-center rounded-full transition-colors ${drop ? 'bg-tang text-tang-ink' : 'hover:bg-forest/[.07] dark:hover:bg-white/[.08]'}`}
              onClick={() => setPanel(panel === 'cart' ? null : 'cart')}
              onDragOver={e => { e.preventDefault(); setDrop(true) }} onDragLeave={() => setDrop(false)}
              onDrop={e => { e.preventDefault(); setDrop(false); const id = e.dataTransfer.getData('text/plain'); if (id) { add(id); toast('Added to cart') } }}>
              <ShoppingBag size={21} strokeWidth={1.8} /><Badge n={qty} />
            </motion.button>
          </div>
        </div>
      </header>
    </>
  )
}

export function MenuDrawer() {
  const { panel, setPanel } = useStore()
  const [open, setOpen] = useState(false)
  const close = () => setPanel(null)
  const Row = ({ href, children }) => <a href={href} onClick={close} className="flex items-center justify-between border-b border-line py-3.5 font-serif text-2xl">{children}<ChevronRight size={18} /></a>
  return (
    <Drawer show={panel === 'menu'} side="left" label="Menu" onClose={close}
      head={<a href="#home" onClick={close} className="flex items-center gap-3 text-forest dark:text-sand"><Mark className="h-7 w-8" /><Wordmark className="text-[11px] text-ink" /></a>}>
      <nav className="px-6">
        <Row href="#home">Home</Row><Row href="#shop">Shop all</Row>
        <button onClick={() => setOpen(v => !v)} aria-expanded={open} className="flex w-full items-center justify-between border-b border-line py-3.5 text-left font-serif text-2xl">
          Collections<motion.span animate={{ rotate: open ? 180 : 0 }} transition={spring}><ChevronDown size={18} /></motion.span>
        </button>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
              {COLS.map(c => <a key={c.id} href={`#c-${c.id}`} onClick={close} className="block border-b border-line py-3 pl-3.5 text-base">{c.name}</a>)}
            </motion.div>
          )}
        </AnimatePresence>
        <Row href="#arrivals">Just arrived</Row><Row href="#wishlist">Wishlist</Row><Row href="#account">Account</Row>
        <Row href="#about">About</Row><Row href="#faq">FAQs</Row><Row href="#contact">Contact</Row>
      </nav>
    </Drawer>
  )
}

/* 12 interruptible: springs pick up from wherever the drawer is mid-flight */
export function Drawer({ show, side = 'right', label, head, children, foot, onClose }) {
  const ref = useRef(null)
  useEffect(() => { if (show) setTimeout(() => ref.current?.querySelector('[data-close]')?.focus({ preventScroll: true }), 80) }, [show])
  useEffect(() => { const k = e => e.key === 'Escape' && onClose(); if (show) addEventListener('keydown', k); return () => removeEventListener('keydown', k) }, [show, onClose])
  const off = side === 'right' ? '104%' : '-104%'
  return (
    <AnimatePresence>
      {show && (
        <>
          <motion.div key="s" className="fixed inset-0 z-[60] bg-forest/30 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
          <motion.aside key="d" ref={ref} aria-label={label} role="dialog" aria-modal="true"
            initial={{ x: off }} animate={{ x: 0 }} exit={{ x: off }} transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className={`fixed bottom-0 top-0 z-[61] flex w-[min(440px,100vw)] flex-col border-white/50 dark:border-white/[.06] bg-paper/85 shadow-[0_0_60px_-20px_rgba(0,0,0,.35)] backdrop-blur-2xl backdrop-saturate-150 ${side === 'right' ? 'right-0 border-l' : 'left-0 border-r'}`}>
            <div className="flex items-center justify-between border-b border-line py-4 pl-6 pr-4">
              {head}
              <IconBtn data-close aria-label={`Close ${label.toLowerCase()}`} onClick={onClose}><X size={21} strokeWidth={1.8} /></IconBtn>
            </div>
            <div className="flex-1 overflow-y-auto">{children}</div>
            {foot}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}

export function Toasts() {
  const { toasts, dismiss } = useStore()
  return (
    <div className="pointer-events-none fixed bottom-[calc(20px+env(safe-area-inset-bottom))] left-1/2 z-[80] flex w-max max-w-[calc(100vw-32px)] -translate-x-1/2 flex-col items-center gap-2" aria-live="polite">
      <AnimatePresence>
        {toasts.map(t => (
          <motion.div key={t.id} layout initial={{ opacity: 0, y: 24, scale: 0.94 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: 0.96 }} transition={spring}
            className={`pointer-events-auto relative flex items-center gap-3.5 overflow-hidden rounded-full border border-white/10 bg-ink/85 text-sm text-paper shadow-lift backdrop-blur-xl ${t.undo ? 'py-2 pl-5 pr-2' : 'px-5 py-3'}`}>
            <span>{t.msg}</span>
            {t.undo && (
              <>
                <motion.button whileTap={{ scale: 0.9 }} onClick={() => { t.undo(); dismiss(t.id) }} className="min-h-[36px] rounded-full bg-tang px-4 font-bold text-tang-ink">Undo</motion.button>
                <motion.i className="absolute bottom-0 left-0 h-[3px] w-full origin-left bg-tang" initial={{ scaleX: 1 }} animate={{ scaleX: 0 }} transition={{ duration: 5, ease: 'linear' }} />
              </>
            )}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}

export function WhatsApp() {
  return (
    <div className="group fixed bottom-[calc(18px+env(safe-area-inset-bottom))] right-[18px] z-50">
      {/* pulsing rings that call attention to the chat button; they rest while hovered */}
      <span aria-hidden="true" className="wa-ring pointer-events-none absolute bottom-0 right-0 h-14 w-14 rounded-full bg-[#25D366] transition-opacity group-hover:opacity-0" />
      <span aria-hidden="true" className="wa-ring wa-ring-2 pointer-events-none absolute bottom-0 right-0 h-14 w-14 rounded-full bg-[#25D366] transition-opacity group-hover:opacity-0" />
    <motion.a href={`https://wa.me/${STORE.wa}`} target="_blank" rel="noopener" aria-label="Chat on WhatsApp" whileTap={{ scale: 0.92 }}
      className="relative flex h-14 max-w-14 items-center gap-2.5 overflow-hidden whitespace-nowrap rounded-full bg-[#25D366] px-4 text-sm font-semibold text-[#063B1E] shadow-lift transition-[max-width] duration-500 ease-out hover:max-w-[270px]">
      <svg viewBox="0 0 24 24" className="wa-icon h-6 w-6 flex-none" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.3-.8-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.3 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.7 1.2 1.5 1.9 1 .9 1.9 1.2 2.2 1.3.3.1.4.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.2.1.7-.1 1.3Z" /></svg>
      <span className="opacity-0 transition-opacity group-hover:opacity-100">Replies in about 10 minutes</span>
    </motion.a>
    </div>
  )
}

export function Footer() {
  const Col = ({ t, links }) => (
    <div><h4 className="mb-3.5 text-[13px] font-semibold text-mint">{t}</h4>
      {links.map(([l, h]) => <a key={l} href={h} className="block py-1.5 text-[15px] transition-[color,transform] duration-300 hover:translate-x-1 hover:text-tang">{l}</a>)}</div>
  )
  return (
    <footer className="mt-20 bg-forest pb-7 pt-14 text-sand lg:mt-28">
      <div className="wrap">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="col-span-2 lg:col-span-1">
            <a href="#home" className="inline-flex flex-col items-start gap-2 text-sand"><Mark className="h-10 w-[46px]" /><Wordmark className="text-[12px]" /></a>
            <p className="mt-3.5 max-w-[32ch] text-sm text-mint">Premium everyday eyewear from Abuja. Sunglasses, clear and anti-bluelight frames, delivered nationwide.</p>
          </div>
          <Col t="Information" links={[['About us', '#about'], ['Shop all', '#shop'], ['Just arrived', '#arrivals']]} />
          <Col t="Help" links={[['FAQs', '#faq'], ['Return policy', '#returns'], ['Contact us', '#contact']]} />
          <Col t="Account" links={[['My account', '#account'], ['My wishlist', '#wishlist'], ['My orders', '#account']]} />
        </div>
        <div className="mt-10 flex flex-wrap justify-between gap-3 border-t border-forest-line pt-5 text-[13px] text-mint">
          <span>© 2026 Annette Classics · Abuja, FCT · {STORE.phone}</span>
          <span>Redesign concept · Photos from Unsplash</span>
        </div>
      </div>
    </footer>
  )
}

export { ArrowRight }
