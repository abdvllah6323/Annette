import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { byId, STORE } from './data'

const Ctx = createContext(null)
export const useStore = () => useContext(Ctx)

const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } }
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch { /* storage unavailable */ } }

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => load('ac-cart', []).filter(l => byId(l.id)))
  const [wish, setWish] = useState(() => new Set(load('ac-wish', []).filter(byId)))
  const [panel, setPanel] = useState(null) // 'cart' | 'menu' | 'search' | null
  const [toasts, setToasts] = useState([])
  const tid = useRef(0)

  useEffect(() => save('ac-cart', cart), [cart])
  useEffect(() => save('ac-wish', [...wish]), [wish])
  useEffect(() => { document.body.style.overflow = panel ? 'hidden' : '' }, [panel])

  const toast = useCallback((msg, undo) => {
    const id = ++tid.current
    setToasts(t => [...t, { id, msg, undo }])
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), undo ? 5000 : 2600)
  }, [])
  const dismiss = useCallback(id => setToasts(t => t.filter(x => x.id !== id)), [])

  const add = useCallback((id, color, qty = 1) => {
    const p = byId(id); if (!p || p.out) return
    color = color || p.colors[0]
    setCart(c => {
      const i = c.findIndex(l => l.id === id && l.color === color)
      if (i < 0) return [...c, { id, color, qty }]
      return c.map((l, j) => j === i ? { ...l, qty: l.qty + qty } : l)
    })
  }, [])
  const setQty = useCallback((i, qty) => setCart(c => c.map((l, j) => j === i ? { ...l, qty: Math.max(1, Math.min(20, qty)) } : l)), [])
  const cartRef = useRef(cart); cartRef.current = cart
  const wishRef = useRef(wish); wishRef.current = wish
  const remove = useCallback(i => {
    const gone = cartRef.current[i]; if (!gone) return
    setCart(c => c.filter((_, j) => j !== i))
    toast(`${byId(gone.id).name} removed`, () => setCart(n => { const m = [...n]; m.splice(Math.min(i, m.length), 0, gone); return m }))
  }, [toast])
  const toggleWish = useCallback(id => {
    const on = !wishRef.current.has(id)
    setWish(w => { const n = new Set(w); on ? n.add(id) : n.delete(id); return n })
    toast(on ? 'Saved to your wishlist' : 'Removed from your wishlist')
  }, [toast])

  const qty = cart.reduce((s, l) => s + l.qty, 0)
  const total = cart.reduce((s, l) => s + l.qty * byId(l.id).price, 0)
  const value = useMemo(() => ({
    cart, qty, total, add, setQty, remove, wish, toggleWish, panel, setPanel, toasts, toast, dismiss, freeAt: STORE.freeAt
  }), [cart, qty, total, add, setQty, remove, wish, toggleWish, panel, toasts, toast, dismiss])
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
