import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Glasses, Sunglasses, Feather, Truck, MapRoute, Gift, WhatsAppIcon } from '../icon'
import { COLS, PRODUCTS, colCount, naira } from '../data'
import { Btn, Counter, Img, Reveal, Tabs, fine } from '../ui'
import { Grid } from '../components/Commerce'

const FILTERS = { all: () => true, sun: p => p.sun, frames: p => !p.sun, premium: p => p.col === 'premium' || p.col === 'titanium' }
const minPrice = Math.min(...PRODUCTS.map(p => p.price))

function Trust() {
  const items = [
    [Truck, <><Counter to={1} onView /> day</>, 'Delivery within Abuja'],
    [MapRoute, <>3–<Counter to={7} onView /> days</>, 'Interstate, after dispatch'],
    [Gift, <>₦<Counter to={100} onView />K</>, 'Free delivery from'],
    [WhatsAppIcon, <><Counter to={10} onView /> min</>, 'Typical WhatsApp reply']
  ]
  return (
    <div className="mt-3 grid grid-cols-2 overflow-hidden rounded-[22px] bg-brand text-onbrand sm:mt-4 lg:grid-cols-4">
      {items.map(([I, n, l], i) => (
        <div key={i} className={`group flex flex-col gap-3 px-5 py-5 sm:px-6 lg:flex-row lg:items-center lg:gap-4 ${i % 2 ? 'border-l border-brand-line' : ''} ${i > 1 ? 'border-t border-brand-line lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l' : ''}`}>
          <motion.span initial={{ scale: 0, rotate: -30 }} whileInView={{ scale: 1, rotate: 0 }} viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 380, damping: 18, delay: 0.08 * i }}
            className="grid h-11 w-11 flex-none place-items-center rounded-full bg-onbrand/10 text-onbrand transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
            <I size={22} />
          </motion.span>
          <div>
            <b className="block font-display text-2xl font-medium tabular-nums sm:text-[28px]">{n}</b>
            <span className="text-[13px] text-soft">{l}</span>
          </div>
        </div>
      ))}
    </div>
  )
}

/* Hero: no card. The photo fills the frame and each piece of text gets its own spot,
   kept clear of the model's face and glasses. */
function Hero() {
  const rise = d => ({ initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: d } })
  return (
    <section className="wrap pt-3 sm:pt-4">
      <div className="relative h-[min(500px,68svh)] min-h-[440px] overflow-hidden rounded-[28px] bg-brand text-cream md:h-[min(700px,84vh)]">
        <motion.div className="absolute inset-0" initial={{ scale: 1.06 }} animate={{ scale: 1 }} transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}>
          <Img k="hero" eager sizes="(max-width: 1240px) 100vw, 1240px" className="absolute inset-0" pos="66% 26%" />
        </motion.div>
        {/* shading only where text sits */}
        <div className="absolute inset-x-0 top-0 h-[58%] bg-gradient-to-b from-brand/85 via-brand/40 to-transparent md:h-40 md:from-brand/60 md:via-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-[30%] bg-gradient-to-t from-brand/85 to-transparent md:h-1/2 md:from-brand/70 md:via-brand/20" />
        <div className="absolute inset-y-0 left-0 hidden w-3/5 bg-gradient-to-r from-brand/75 via-brand/30 to-transparent md:block" />
        <div className="absolute right-0 top-0 hidden h-56 w-1/2 bg-gradient-to-bl from-brand/70 via-brand/25 to-transparent md:block" />

        {/* top left: the store's tagline */}
        <motion.p {...rise(0.15)} className="absolute left-5 top-5 flex items-center gap-2.5 text-[14px] text-cream/90 md:left-12 md:top-11 md:text-[15px]">
          <span className="h-px w-6 bg-accent md:w-8" />Bringing you classic trends…
        </motion.p>

        {/* headline: under the tagline on phones (over her hair, clear of the face), left-centre on desktop */}
        <motion.h1 {...rise(0.25)} className="absolute left-5 right-5 top-[52px] text-[38px] leading-[.98] sm:text-6xl md:left-12 md:right-auto md:top-[26%] md:text-7xl xl:text-[88px]">
          Premium<br />everyday<br /><span className="text-accent">eyewear.</span>
        </motion.h1>

        {/* bottom left: one line and the call to action */}
        <motion.div {...rise(0.4)} className="absolute bottom-5 left-5 right-5 md:bottom-12 md:left-12 md:right-auto md:max-w-sm">
          <p className="mb-5 hidden text-[16px] text-cream/85 md:block">Sunglasses, clear and anti-bluelight frames, delivered next day across Abuja and nationwide in a few days.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <Btn href="#shop" variant="accent" magnetic>Start shopping</Btn>
            <a href="#arrivals" className="border-b-[1.5px] border-current pb-0.5 text-[15px] font-semibold">See what's new</a>
          </div>
        </motion.div>

        {/* top right (desktop): quick facts, level with the tagline and clear of the face */}
        <motion.dl {...rise(0.55)} className="absolute right-12 top-9 hidden gap-9 text-right md:flex">
          {[[naira(minPrice), 'Frames from'], [`${PRODUCTS.length}+`, 'Styles in store'], [COLS.length, 'Collections']].map(([v, l]) => (
            <div key={l} className="flex flex-col-reverse"><dt className="text-[13px] text-cream/75">{l}</dt><dd className="font-display text-[28px]">{v}</dd></div>
          ))}
        </motion.dl>
      </div>
      <Trust />
    </section>
  )
}

/* 04 expanding collection cards */
function Collections() {
  const [hot, setHot] = useState(0)
  return (
    <section className="wrap py-16 lg:py-24">
      <Reveal className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div><h2 className="text-[32px] lg:text-[42px]">Shop by collection</h2><p className="mt-2 text-muted">Seven edits, from everyday clear frames to titanium.</p></div>
        <a href="#shop" className="group inline-flex items-center gap-1.5 border-b-[1.5px] border-current pb-0.5 font-semibold">View everything <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" /></a>
      </Reveal>
      <div className="no-bar -mx-4 flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:h-[460px] lg:overflow-visible lg:px-0">
        {COLS.map((c, i) => {
          const open = fine ? hot === i : true
          return (
            <motion.a key={c.id} href={`#c-${c.id}`} onPointerEnter={() => setHot(i)} onFocus={() => setHot(i)}
              animate={fine ? { flexGrow: open ? 3.4 : 1 } : undefined} transition={{ type: 'spring', stiffness: 200, damping: 28 }}
              className="group relative h-[360px] flex-none basis-[64%] snap-start overflow-hidden rounded-[22px] bg-brand text-onbrand sm:basis-[42%] lg:h-full lg:flex-1 lg:basis-0">
              <Img k={`col-${c.id}`} sizes="(max-width: 1024px) 64vw, 520px" className="absolute inset-0" imgClass="transition-transform duration-[1.2s] group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-brand/85 via-brand/10 to-transparent" />
              <div className={`glass-dark absolute bottom-3 left-3 right-3 flex items-end justify-between gap-3 rounded-2xl p-3.5 transition-opacity duration-300 ${open ? 'opacity-100' : 'lg:opacity-0'}`}>
                <div className="min-w-0"><b className="block truncate font-display text-xl font-medium">{c.short}</b><span className="text-[13px] text-soft">{colCount(c.id) ? `${colCount(c.id)} style${colCount(c.id) > 1 ? 's' : ''}` : 'Coming soon'}</span></div>
                <span className="grid h-10 w-10 flex-none place-items-center rounded-full bg-accent text-accent-ink transition-transform duration-300 group-hover:-rotate-45"><ArrowRight size={18} /></span>
              </div>
              <span className={`absolute bottom-5 left-1/2 hidden -translate-x-1/2 whitespace-nowrap font-display text-lg [writing-mode:vertical-rl] [transform:translateX(-50%)_rotate(180deg)] transition-opacity duration-300 lg:block ${open ? 'opacity-0' : 'opacity-100'}`}>{c.short}</span>
            </motion.a>
          )
        })}
      </div>
    </section>
  )
}

function Arrivals() {
  const [pick, setPick] = useState('all')
  const items = PRODUCTS.filter(FILTERS[pick]).slice(0, 8)
  return (
    <section className="wrap pb-16 lg:pb-24">
      <Reveal className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div><h2 className="text-[32px] lg:text-[42px]">Just arrived</h2><p className="mt-2 text-muted">The newest frames and sunnies in the store.</p></div>
        <Tabs label="Filter new arrivals" value={pick} onChange={setPick} items={[['all', 'All'], ['sun', 'Sunglasses'], ['frames', 'Clear frames'], ['premium', 'Premium']]} />
      </Reveal>
      <Grid items={items} />
      <div className="mt-8 text-center"><Btn href="#shop" magnetic>See all {PRODUCTS.length} styles</Btn></div>
    </section>
  )
}

function Band() {
  const Panel = ({ k, title, body, links, pos }) => (
    <div className="group relative min-h-[480px] overflow-hidden lg:min-h-[560px]">
      <Img k={k} sizes="(max-width: 1024px) 100vw, 620px" pos={pos} className="absolute inset-0" imgClass="transition-transform duration-[1.4s] group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-brand/80 via-brand/10 to-transparent" />
      <div className="glass-dark absolute bottom-4 left-4 right-4 rounded-[22px] p-6 sm:bottom-6 sm:left-6 sm:right-6 sm:p-7">
        <h2 className="max-w-[16ch] text-[28px] lg:text-[36px]">{title}</h2>
        <p className="mt-2.5 max-w-[40ch] text-soft">{body}</p>
        <div className="mt-5 flex flex-wrap gap-2.5">{links.map(([l, h], i) => <Btn key={h} href={h} variant={i ? 'lineLight' : 'accent'} magnetic={!i}>{l}</Btn>)}</div>
      </div>
    </div>
  )
  return (
    <section className="bg-brand py-16 text-onbrand lg:py-24">
      <div className="wrap">
        <Reveal className="grid grid-cols-1 overflow-hidden rounded-[28px] border border-brand-line lg:grid-cols-2">
          <Panel k="band-screen" title="See the world in a sharper light" body="Clear and anti-bluelight frames for long days at the screen and everything after." links={[['Women frames', '#c-women-clear'], ['Men frames', '#c-men-clear']]} />
          <Panel k="band-sun" title="Shades made for the Abuja sun" body="Bold cateyes, aviators and premium sunnies with a classic edge." links={[['Women sunnies', '#c-women-sunglasses'], ['Men sunnies', '#c-men-sunglasses']]} />
        </Reveal>
        <Reveal className="mt-4 grid grid-cols-1 gap-px overflow-hidden rounded-[28px] border border-brand-line bg-brand-line md:grid-cols-3">
          {[[Glasses, 'A shape for every face', 'Square, round, oval, cateye, aviator and rimless styles.'],
            [Sunglasses, 'Sun or screen', 'Tinted sunglasses, plus clear and anti-bluelight frames for everyday wear.'],
            [Feather, 'Premium and titanium', 'Lightweight titanium frames and a premium line for something special.']].map(([I, h, p]) => (
            <div key={h} className="bg-brand p-7"><I size={30} strokeWidth={1.6} className="text-accent" /><h3 className="mb-1.5 mt-4 text-xl">{h}</h3><p className="text-sm text-soft">{p}</p></div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

function Popup() {
  const [msg, setMsg] = useState('')
  return (
    <section className="wrap pt-16 lg:pt-24">
      <Reveal className="grid grid-cols-1 overflow-hidden rounded-[28px] bg-sunk md:grid-cols-2">
        <Img k="popup" sizes="(max-width: 768px) 100vw, 620px" className="min-h-[260px] md:min-h-[420px]" />
        <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-14">
          <h2 className="text-[32px] lg:text-[42px]">Catch us at the next Abuja pop-up</h2>
          <p className="mt-3 text-muted">Try-ons, discounts and freebies in person. Leave your email and we'll tell you when and where.</p>
          <form noValidate className="glass mt-6 flex gap-2 rounded-full p-1.5" onSubmit={e => { e.preventDefault(); const v = e.currentTarget.email.value.trim(); setMsg(/^\S+@\S+\.\S+$/.test(v) ? 'Prototype: sign-ups are not connected yet.' : 'Enter a valid email address.') }}>
            <label htmlFor="pe" className="sr-only">Email address</label>
            <input id="pe" name="email" type="email" autoComplete="email" placeholder="you@example.com" onChange={() => setMsg('')} className="min-w-0 flex-1 bg-transparent px-4 text-base outline-none" />
            <Btn variant="accent">Notify me</Btn>
          </form>
          <p className="mt-2.5 min-h-[20px] text-[13px] text-muted" aria-live="polite">{msg}</p>
        </div>
      </Reveal>
    </section>
  )
}

export default function Home() {
  return <><Hero /><Collections /><Arrivals /><Band /><Popup /></>
}
