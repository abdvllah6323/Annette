import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { Check, ChevronDown, Moon, Sun, Heart as HeartLine, HeartSolid } from './icon'
import { AnimatePresence, animate, motion, useInView, useMotionValue, useSpring } from 'framer-motion'
import { img, photo } from './data'

export const spring = { type: 'spring', stiffness: 420, damping: 32 }
export const soft = { type: 'spring', stiffness: 260, damping: 30 }
export const fine = typeof matchMedia !== 'undefined' && matchMedia('(hover:hover) and (pointer:fine)').matches

/* Logo: the store's AC monogram, traced from the original and set in the new palette */
export function Mark({ className = 'h-9 w-10', dot }) {
  return (
    <svg viewBox="0 0 45 39" className={className} aria-hidden="true">
      <g fill="currentColor">
        <path d="M5.4 1.2 L6.8 1.2 L20.3 37.1 L10.8 37.1 L5.6 23.2 L1 12.6 Z" />
        <path d="M0.8 28.7 H7.1 L3.9 31.3 Z" />
        <path d="M30.2 1 C21.6 5 16.9 11.6 16.9 19.3 C16.9 27.2 21.6 33.6 30.2 37.9 C27.5 31.6 26.7 25.4 26.7 19.3 C26.7 13 27.6 7 30.2 1 Z" />
      </g>
      <circle cx="39.8" cy="5.3" r="4.1" style={{ fill: dot || 'rgb(var(--accent))' }} />
    </svg>
  )
}

/* Wordmark as on the original logo: spaced capitals in a geometric sans */
export function Wordmark({ className = '' }) {
  return <span className={`whitespace-nowrap font-wordmark font-normal uppercase tracking-[.22em] ${className}`}>Annette Classics</span>
}

/* Responsive, lazy, fade-in photo from public/images */
export function Img({ k, sizes = '(max-width: 768px) 100vw, 50vw', className = '', imgClass = '', eager = false, pos }) {
  const p = photo(k)
  const ref = useRef(null)
  const [state, setState] = useState('loading')
  useEffect(() => { const el = ref.current; if (el?.complete && el.naturalWidth) setState('ok') }, [k])
  if (!p) return null
  return (
    <div className={`${/\b(absolute|fixed)\b/.test(className) ? '' : 'relative '}overflow-hidden bg-sunk2 ${className}`}>
      {state !== 'error' && (
        <img
          ref={ref}
          src={img(k, 1200)}
          srcSet={`${img(k, 600)} 600w, ${img(k, 1200)} 1200w`}
          sizes={sizes}
          alt={p.alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          fetchpriority={eager ? 'high' : undefined}
          onLoad={() => setState('ok')}
          onError={() => setState('error')}
          style={{ objectPosition: pos || p.pos }}
          className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700 ease-out ${state === 'ok' ? 'opacity-100' : 'scale-[1.03] opacity-0'} ${imgClass}`}
        />
      )}
    </div>
  )
}

/* 01 button press + 05 magnetic */
export function Btn({ href, variant = 'brand', magnetic = false, className = '', children, ...rest }) {
  const styles = {
    brand: 'bg-brand text-onbrand hover:bg-brand-2',
    accent: 'bg-accent text-accent-ink hover:bg-accent-hover',
    line: 'border-[1.5px] border-current hover:bg-ink hover:text-paper hover:border-ink',
    lineLight: 'border-[1.5px] border-onbrand/70 text-onbrand hover:bg-onbrand hover:text-brand',
    glass: 'glass text-ink hover:bg-card/75'
  }
  const cls = `group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full px-6 text-[15px] font-semibold transition-colors duration-200 select-none disabled:pointer-events-none disabled:opacity-45 ${styles[variant]} ${className}`
  const Comp = href ? motion.a : motion.button
  const el = <Comp href={href} whileTap={{ scale: 0.94 }} transition={spring} className={cls} {...rest}>{children}</Comp>
  return magnetic ? <Magnetic>{el}</Magnetic> : el
}

export function Magnetic({ children, strength = 0.28 }) {
  const x = useMotionValue(0), y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 14, mass: 0.4 }), sy = useSpring(y, { stiffness: 220, damping: 14, mass: 0.4 })
  if (!fine) return children
  return (
    <motion.span
      className="inline-flex"
      style={{ x: sx, y: sy }}
      onPointerMove={e => { const r = e.currentTarget.getBoundingClientRect(); x.set((e.clientX - r.left - r.width / 2) * strength); y.set((e.clientY - r.top - r.height / 2) * strength * 1.4) }}
      onPointerLeave={() => { x.set(0); y.set(0) }}
    >{children}</motion.span>
  )
}

/* 02 tab indicator (shared layout pill) */
export function Tabs({ items, value, onChange, dark = false, label }) {
  const id = useId()
  return (
    <div role="tablist" aria-label={label} className={`no-bar relative inline-flex max-w-full gap-0.5 overflow-x-auto rounded-full p-1 ${dark ? 'bg-white/10' : 'glass'}`}>
      {items.map(([v, l]) => {
        const on = v === value
        return (
          <button key={v} role="tab" aria-selected={on} onClick={() => onChange(v)}
            className={`relative min-h-[40px] whitespace-nowrap rounded-full px-4 text-sm font-medium transition-colors ${on ? (dark ? 'text-accent-ink' : 'text-onbrand') : dark ? 'text-onbrand' : 'text-ink'}`}>
            {on && <motion.span layoutId={id} transition={{ type: 'spring', stiffness: 380, damping: 30 }} className={`absolute inset-0 rounded-full ${dark ? 'bg-accent' : 'bg-brand'}`} />}
            <span className="relative">{l}</span>
          </button>
        )
      })}
    </div>
  )
}

/* 03 number counter */
export function Counter({ to, format = n => Math.round(n), onView = false, duration = 1.2, className }) {
  const ref = useRef(null)
  const seen = useInView(ref, { once: true, margin: '-40px' })
  const from = useRef(onView ? 0 : to)
  useEffect(() => {
    if (onView && !seen) return
    const el = ref.current; if (!el) return
    const c = animate(from.current, to, { duration, ease: [0.22, 1, 0.36, 1], onUpdate: v => { el.textContent = format(v) } })
    from.current = to
    return () => c.stop()
  }, [to, seen])
  return <span ref={ref} className={className}>{format(onView ? 0 : to)}</span>
}

export function Reveal({ children, className = '', delay = 0, as = 'div' }) {
  const C = motion[as]
  return (
    <C className={className} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}>
      {children}
    </C>
  )
}

/* 07 icon morph: heart outline swaps to a filled heart with a pop */
export function Heart({ on, onClick, label, className = '' }) {
  return (
    <motion.button whileTap={{ scale: 0.8 }} transition={spring} onClick={onClick} aria-pressed={on} aria-label={label}
      className={`grid h-10 w-10 place-items-center rounded-full ${className}`}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={on ? 'on' : 'off'} className={on ? 'text-accent' : 'text-ink'}
          initial={{ scale: on ? 0.3 : 0.8, opacity: 0 }} animate={{ scale: on ? [1.35, 0.92, 1] : 1, opacity: 1 }} exit={{ scale: 0.6, opacity: 0 }} transition={{ duration: on ? 0.45 : 0.18 }}>
          {on ? <HeartSolid size={19} /> : <HeartLine size={19} />}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  )
}

export function Crumb({ items, light }) {
  return (
    <nav aria-label="Breadcrumb" className={`mb-4 flex flex-wrap gap-2 text-[13px] ${light ? 'text-white/75 [&_a:hover]:text-white' : 'text-muted'}`}>
      <a href="#home" className={light ? 'hover:underline' : 'hover:text-ink hover:underline'}>Home</a>
      {items.map(([l, h], i) => <span key={i} className="flex gap-2"><span aria-hidden>/</span>{h ? <a href={h} className={light ? 'hover:underline' : 'hover:text-ink hover:underline'}>{l}</a> : <span className={light ? 'text-white' : 'text-ink'}>{l}</span>}</span>)}
    </nav>
  )
}

/* Custom dropdown (listbox) with keyboard support, a sliding highlight and a check that pops in */
export function Select({ value, options, onChange, label, className = '' }) {
  const [open, setOpen] = useState(false)
  const [hi, setHi] = useState(() => Math.max(0, options.findIndex(o => o[0] === value)))
  const root = useRef(null), list = useRef(null)
  const id = useId()
  const cur = options.find(o => o[0] === value) || options[0]
  useEffect(() => {
    if (!open) return
    setHi(Math.max(0, options.findIndex(o => o[0] === value)))
    const away = e => { if (!root.current?.contains(e.target)) setOpen(false) }
    addEventListener('pointerdown', away)
    setTimeout(() => list.current?.focus(), 0)
    return () => removeEventListener('pointerdown', away)
  }, [open])
  const pick = i => { onChange(options[i][0]); setOpen(false); root.current?.querySelector('button')?.focus() }
  const onKey = e => {
    const n = options.length
    if (e.key === 'ArrowDown') { e.preventDefault(); setHi(h => (h + 1) % n) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setHi(h => (h - 1 + n) % n) }
    else if (e.key === 'Home') { e.preventDefault(); setHi(0) }
    else if (e.key === 'End') { e.preventDefault(); setHi(n - 1) }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(hi) }
    else if (e.key === 'Escape' || e.key === 'Tab') { setOpen(false) }
  }
  return (
    <div ref={root} className={`relative ${className}`}>
      <motion.button type="button" whileTap={{ scale: 0.96 }} aria-haspopup="listbox" aria-expanded={open} aria-label={`${label}: ${cur[1]}`}
        onClick={() => setOpen(v => !v)} onKeyDown={e => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); setOpen(true) } }}
        className={`flex min-h-[44px] items-center gap-2 rounded-full border-[1.5px] bg-card pl-4 pr-3 text-[15px] transition-colors ${open ? 'border-brand dark:border-soft/60' : 'border-line hover:border-brand dark:hover:border-soft/60'}`}>
        <span className="text-muted">{label}:</span>
        <span className="relative overflow-hidden font-medium">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span key={cur[0]} className="block" initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -14, opacity: 0 }} transition={spring}>{cur[1]}</motion.span>
          </AnimatePresence>
        </span>
        <motion.span animate={{ rotate: open ? 180 : 0 }} transition={spring}><ChevronDown size={16} /></motion.span>
      </motion.button>
      <AnimatePresence>
        {open && (
          <motion.ul ref={list} role="listbox" tabIndex={-1} aria-label={label} aria-activedescendant={`${id}-${hi}`} onKeyDown={onKey}
            initial={{ opacity: 0, y: -6, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 500, damping: 34 }}
            className="glass absolute right-0 top-[calc(100%+8px)] z-30 min-w-[240px] origin-top-right rounded-2xl p-1.5 outline-none sm:left-auto max-sm:left-0 max-sm:right-auto max-sm:origin-top-left">
            {options.map(([v, l], i) => (
              <li key={v} id={`${id}-${i}`} role="option" aria-selected={v === value}
                onPointerEnter={() => setHi(i)} onClick={() => pick(i)}
                className="relative flex min-h-[44px] cursor-pointer items-center justify-between gap-3 rounded-xl px-3.5 text-[15px]">
                {hi === i && <motion.span layoutId={`${id}-hl`} className="absolute inset-0 rounded-xl bg-brand/[.08] dark:bg-white/[.07]" transition={{ type: 'spring', stiffness: 500, damping: 38 }} />}
                <span className={`relative ${v === value ? 'font-semibold' : ''}`}>{l}</span>
                <AnimatePresence>
                  {v === value && <motion.span className="relative text-accent" initial={{ scale: 0, rotate: -45 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0 }} transition={spring}><Check size={17} strokeWidth={2.4} /></motion.span>}
                </AnimatePresence>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}

/* Theme: light or dark, switched with a circle that sweeps over the whole screen from the toggle */
const readTheme = () => {
  try { const t = localStorage.getItem('ac-theme'); if (t) return t } catch { /* storage unavailable */ }
  const attr = document.documentElement.getAttribute('data-theme')
  if (attr === 'dark' || attr === 'light') return attr
  return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}
export function useTheme() {
  const [theme, setTheme] = useState(readTheme)
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', `rgb(${getComputedStyle(document.documentElement).getPropertyValue(theme === 'dark' ? '--paper' : '--brand').trim().split(' ').join(',')})`)
  }, [theme])
  const toggle = useCallback(e => {
    const next = theme === 'dark' ? 'light' : 'dark'
    try { localStorage.setItem('ac-theme', next) } catch { /* storage unavailable */ }
    const apply = () => { flushSync(() => setTheme(next)); document.documentElement.classList.toggle('dark', next === 'dark') }
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!document.startViewTransition || calm) return apply()
    const r = e.currentTarget.getBoundingClientRect()
    const x = r.left + r.width / 2, y = r.top + r.height / 2
    const end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
    const t = document.startViewTransition(apply)
    t.ready.then(() => document.documentElement.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${end}px at ${x}px ${y}px)`] },
      { duration: 750, easing: 'cubic-bezier(.65,0,.35,1)', pseudoElement: '::view-transition-new(root)' }
    )).catch(() => {})
  }, [theme])
  return [theme, toggle]
}

export function ThemeToggle({ className = '' }) {
  const [theme, toggle] = useTheme()
  const dark = theme === 'dark'
  return (
    <motion.button whileTap={{ scale: 0.86 }} transition={spring} onClick={toggle} aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`relative grid h-11 w-11 place-items-center overflow-hidden rounded-full transition-colors [@media(hover:hover)]:hover:bg-brand/[.07] dark:[@media(hover:hover)]:hover:bg-white/[.08] ${className}`}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={theme} initial={{ y: dark ? 18 : -18, rotate: -90, opacity: 0 }} animate={{ y: 0, rotate: 0, opacity: 1 }} exit={{ y: dark ? -18 : 18, rotate: 90, opacity: 0 }} transition={spring}>
          {dark ? <Sun size={21} strokeWidth={1.8} /> : <Moon size={20} strokeWidth={1.8} />}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  )
}
