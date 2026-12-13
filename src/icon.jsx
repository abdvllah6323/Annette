import { ICONS } from './icons'

// Flaticon UIcons (regular rounded) as inline SVG. Same names as the old icon set,
// so components read naturally: <Search size={20} />. Icons: Uicons by Flaticon.
export function Icon({ n, size = 20, className = '', title, ...rest }) {
  const [vb, d] = ICONS[n]
  const s = Math.round(size * 0.9) // UIcons sit larger in their box than outline sets
  return (
    <svg viewBox={vb} width={s} height={s} fill="currentColor" className={`flex-none overflow-visible ${className}`} aria-hidden={title ? undefined : true} role={title ? 'img' : undefined} {...rest}>
      {title && <title>{title}</title>}
      <path d={d} />
    </svg>
  )
}
const make = n => ({ size, className, strokeWidth, ...rest }) => <Icon n={n} size={size} className={className} {...rest} />
export const Search = make('search')
export const User = make('user')
export const Heart = make('heart')
export const HeartSolid = make('heart-solid')
export const ShoppingBag = make('shopping-bag')
export const X = make('cross-small')
export const ArrowRight = make('arrow-small-right')
export const ChevronLeft = make('angle-small-left')
export const ChevronRight = make('angle-small-right')
export const ChevronDown = make('angle-small-down')
export const Check = make('check')
export const Plus = make('plus-small')
export const Minus = make('minus-small')
export const Trash2 = make('trash')
export const Truck = make('shipping-fast')
export const ShieldCheck = make('shield-check')
export const MessageCircle = make('comment-alt')
export const MapPin = make('marker')
export const Phone = make('phone-call')
export const Glasses = make('glasses')
export const Sunglasses = make('sunglasses')
export const Sun = make('sun')
export const Moon = make('moon')
export const Feather = make('feather')
export const Star = make('star')
export const WhatsAppIcon = make('whatsapp')

// The cream version drops the arrow after button labels (cleaner); the forest version keeps it for now.
export const CREAM = import.meta.env.VITE_PALETTE === 'cream'
export const BtnArrow = () => (CREAM ? null : <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />)
