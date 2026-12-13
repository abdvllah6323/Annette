import { useEffect, useId, useRef, useState } from 'react'
import { animate, motion, useInView, useMotionValue, useSpring } from 'framer-motion'
import { img, photo } from './data'

export const spring = { type: 'spring', stiffness: 420, damping: 32 }
export const soft = { type: 'spring', stiffness: 260, damping: 30 }
export const fine = typeof matchMedia !== 'undefined' && matchMedia('(hover:hover) and (pointer:fine)').matches

/* Logo: the store's AC monogram, redrawn in the new palette */
export function Mark({ className = 'h-9 w-10', dot = '#FF6B2C' }) {
  return (
    <svg viewBox="0 0 54 46" className={className} aria-hidden="true">
      <g fill="currentColor">
        <path d="M5.2 1.6 L7.6 2.2 L16 22.5 L23.8 43.6 L13.2 44.2 L6.4 27 Z" />
        <path d="M5.6 2.4 L6.6 2.6 L4.4 33.6 L3.3 33.6 Z" />
        <path d="M1.6 33.2 H7.2 L6.2 34.6 H2.6 Z" />
        <path d="M34 1.8 C24.4 5 20 13.6 20.1 23.2 C20.2 32.6 25 40 33.8 43.6 C31.4 37 30.9 30 31 23 C31.1 15.4 32 8.4 34 1.8 Z" />
      </g>
      <circle cx="47.2" cy="5.6" r="4.6" fill={dot} />
    </svg>
  )
}

/* Responsive, lazy, fade-in photo from public/images */
export function Img({ k, sizes = '(max-width: 768px) 100vw, 50vw', className = '', imgClass = '', eager = false, pos }) {
  const p = photo(k)
  const ref = useRef(null)
  const [state, setState] = useState('loading')
  useEffect(() => { const el = ref.current; if (el?.complete && el.naturalWidth) setState('ok') }, [k])
  if (!p) return null
  return (
    <div className={`${/\b(absolute|fixed)\b/.test(className) ? '' : 'relative '}overflow-hidden bg-sand-2 ${className}`}>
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
export function Btn({ href, variant = 'forest', magnetic = false, className = '', children, ...rest }) {
  const styles = {
    forest: 'bg-forest text-sand hover:bg-forest-2',
    tang: 'bg-tang text-tang-ink hover:bg-tang-hover',
    line: 'border-[1.5px] border-current hover:bg-ink hover:text-paper hover:border-ink',
    lineLight: 'border-[1.5px] border-sand/70 text-sand hover:bg-sand hover:text-forest',
    glass: 'glass text-ink hover:bg-white/75'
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
            className={`relative min-h-[40px] whitespace-nowrap rounded-full px-4 text-sm font-medium transition-colors ${on ? (dark ? 'text-tang-ink' : 'text-sand') : dark ? 'text-sand' : 'text-ink'}`}>
            {on && <motion.span layoutId={id} transition={{ type: 'spring', stiffness: 380, damping: 30 }} className={`absolute inset-0 rounded-full ${dark ? 'bg-tang' : 'bg-forest'}`} />}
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

/* 07 icon morph: heart outline to filled with a pop */
export function Heart({ on, onClick, label, className = '' }) {
  return (
    <motion.button whileTap={{ scale: 0.8 }} transition={spring} onClick={onClick} aria-pressed={on} aria-label={label}
      className={`grid h-10 w-10 place-items-center rounded-full ${className}`}>
      <motion.svg viewBox="0 0 24 24" className="h-5 w-5" animate={on ? { scale: [1, 1.35, 0.9, 1] } : { scale: 1 }} transition={{ duration: 0.45 }}>
        <motion.path d="M12 20s-7.5-4.6-9-9.3C2 7.4 4.2 4.5 7.3 4.5c2 0 3.6 1.1 4.7 2.8 1.1-1.7 2.7-2.8 4.7-2.8 3.1 0 5.3 2.9 4.3 6.2C19.5 15.4 12 20 12 20Z"
          strokeWidth="1.8" strokeLinejoin="round" animate={{ fill: on ? '#FF6B2C' : 'rgba(255,107,44,0)', stroke: on ? '#FF6B2C' : '#13201A' }} transition={{ duration: 0.25 }} />
      </motion.svg>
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
