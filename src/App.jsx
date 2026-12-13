import { useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { StoreProvider } from './store'
import { byId, colOf, naira } from './data'

const DESCS = {
  home: 'Bringing you classic trends... Premium everyday eyewear from Abuja: sunglasses, clear and anti-bluelight frames. Next-day delivery within Abuja, free delivery from ₦100K.',
  shop: 'Shop all Annette Classics eyewear: sunglasses, clear and anti-bluelight frames, titanium and premium collections.',
  arrivals: 'Just arrived at Annette Classics: the newest sunglasses and frames.',
  about: 'Annette Classics is an Abuja eyewear store bringing you classic trends, delivered across Nigeria.',
  faq: 'Delivery times, free delivery, pop-ups and returns at Annette Classics.',
  returns: 'The Annette Classics return policy.',
  contact: 'Contact Annette Classics in Abuja by phone or WhatsApp. We usually reply within about 10 minutes.'
}
import { Header, Footer, MenuDrawer, Toasts, WhatsApp } from './components/Chrome'
import { CartDrawer, SearchOverlay } from './components/Commerce'
import Home from './pages/Home'
import Shop from './pages/Shop'
import Product from './pages/Product'
import NotFound from './pages/NotFound'
import { About, Account, Contact, Faq, Returns, Wishlist } from './pages/Info'

// Plain #name routes (#shop, #c-premium, #p-dee-sunnies) so links work on GitHub Pages and in previews.
function parse() {
  const h = decodeURIComponent(location.hash.slice(1)) || 'home'
  if (h.startsWith('p-')) return { name: 'product', id: h.slice(2), title: byId(h.slice(2))?.name }
  if (h.startsWith('c-')) return { name: 'col', id: h.slice(2), title: colOf(h.slice(2))?.name }
  const pages = { home: 'Premium everyday eyewear', shop: 'Shop all', arrivals: 'Just arrived', about: 'About', faq: 'FAQs', returns: 'Return policy', contact: 'Contact', account: 'Account', wishlist: 'Wishlist' }
  return pages[h] ? { name: h, title: pages[h] } : { name: 'missing', title: 'Page not found' }
}
const depth = n => (n === 'home' ? 0 : n === 'product' ? 2 : 1)

function Page({ r }) {
  switch (r.name) {
    case 'home': return <Home />
    case 'shop': return <Shop kind="shop" />
    case 'arrivals': return <Shop kind="arrivals" />
    case 'col': return r.title ? <Shop key={r.id} colId={r.id} /> : <NotFound />
    case 'product': return <Product key={r.id} id={r.id} />
    case 'about': return <About />
    case 'faq': return <Faq />
    case 'returns': return <Returns />
    case 'contact': return <Contact />
    case 'account': return <Account />
    case 'wishlist': return <Wishlist />
    default: return <NotFound />
  }
}

/* 09 slide direction: deeper pages enter from the right, going back enters from the left */
export default function App() {
  const [[r, dir], set] = useState(() => [parse(), 1])
  useEffect(() => {
    const on = () => {
      const n = parse()
      if (!n.name) return
      set(([prev]) => [n, depth(n.name) >= depth(prev.name) ? 1 : -1])
      scrollTo(0, 0)
    }
    addEventListener('hashchange', on)
    return () => removeEventListener('hashchange', on)
  }, [])
  // Same title pattern as the live store, plus a description per page
  useEffect(() => {
    const tag = 'Annette Classics. Bringing you classic trends...'
    document.title = r.name === 'home' ? tag : `${r.title || 'Annette Classics'} | ${tag}`
    const p = r.name === 'product' ? byId(r.id) : null
    const desc = p
      ? `${p.name}, ${naira(p.price)}. ${p.sun ? 'Sunglasses' : 'Clear frames'} from Annette Classics. Next-day delivery within Abuja, free delivery from ₦100K.`
      : r.name === 'col' && r.title ? `Shop ${r.title.toLowerCase()} at Annette Classics. Bringing you classic trends... Next-day delivery within Abuja.`
      : DESCS[r.name] || DESCS.home
    document.querySelector('meta[name=description]')?.setAttribute('content', desc)
  }, [r])
  const key = r.name + (r.id || '')
  return (
    <MotionConfig reducedMotion="user">
      <StoreProvider>
        <a href="#main" onClick={e => { e.preventDefault(); document.getElementById('main')?.focus() }} className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-[90] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2">Skip to content</a>
        <Header route={r.name} />
        <main id="main" tabIndex={-1} className="min-h-[60vh] overflow-x-clip">
          <AnimatePresence mode="wait" initial={false} custom={dir}>
            <motion.div key={key} custom={dir}
              variants={{ in: d => ({ opacity: 0, x: 36 * d }), show: { opacity: 1, x: 0 }, out: d => ({ opacity: 0, x: -24 * d }) }}
              initial="in" animate="show" exit="out" transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}>
              <Page r={r} />
            </motion.div>
          </AnimatePresence>
        </main>
        <Footer />
        <WhatsApp />
        <CartDrawer />
        <MenuDrawer />
        <SearchOverlay />
        <Toasts />
      </StoreProvider>
    </MotionConfig>
  )
}
