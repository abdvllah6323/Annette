import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Heart as HeartIcon, MapPin, MessageCircle, Phone, Plus } from 'lucide-react'
import { PRODUCTS, STORE, naira } from '../data'
import { Btn, Crumb, Img, Mark, Reveal, spring } from '../ui'
import { Grid } from '../components/Commerce'
import { useStore } from '../store'

const Head = ({ crumb, title, sub }) => (
  <section className="wrap pb-8 pt-10"><Crumb items={[[crumb]]} /><h1 className="text-5xl lg:text-[64px]">{title}</h1>{sub && <p className="mt-3 max-w-[52ch] text-muted">{sub}</p>}</section>
)

export function About() {
  return (
    <>
      <section className="wrap pt-6"><Crumb items={[['About']]} /></section>
      <section className="wrap">
        <div className="relative overflow-hidden rounded-[28px] bg-forest">
          <Img k="about-store" eager sizes="(max-width: 1240px) 100vw, 1240px" className="absolute inset-0" />
          <div className="absolute inset-0 bg-gradient-to-r from-forest/85 via-forest/40 to-forest/10" />
          <div className="relative flex min-h-[440px] items-end p-4 sm:p-8 lg:min-h-[520px] lg:p-12">
            <div className="glass-ink max-w-2xl rounded-[24px] p-6 text-cream sm:p-9">
              <Mark className="mb-5 h-10 w-[46px] text-cream" />
              <h1 className="text-[40px] lg:text-6xl">Classic trends, worn every day</h1>
              <p className="mt-4 text-lg text-white/85">Annette Classics is an Abuja eyewear store. We bring you sunglasses, clear and anti-bluelight frames, titanium pieces and a premium line, and we deliver them across Nigeria.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="wrap grid grid-cols-1 items-center gap-8 pt-16 md:grid-cols-2 lg:gap-14 lg:pt-24">
        <Reveal><Img k="about-portrait" sizes="(max-width: 768px) 100vw, 600px" className="aspect-[4/5] rounded-[28px]" /></Reveal>
        <Reveal delay={0.1} className="max-w-xl">
          <h2 className="text-[32px] lg:text-[42px]">What we do</h2>
          <p className="mt-4 text-[17px] text-muted">We pick frames in shapes that suit real faces: squares and rounds, soft ovals, cateyes, aviators and barely-there rimless styles. Each one comes in the colours that wear best.</p>
          <h2 className="mt-10 text-[32px] lg:text-[42px]">Where to find us</h2>
          <p className="mt-4 text-[17px] text-muted">Our headquarters is in Abuja, FCT, and we hold pop-up events around the city with try-ons and offers. Order online any time, or talk to us on WhatsApp. We usually reply within about 10 minutes.</p>
          <div className="mt-7 flex flex-wrap gap-3"><Btn href="#shop" variant="tang" magnetic>Shop the collection <ArrowRight size={18} /></Btn><Btn href="#contact" variant="line">Contact us</Btn></div>
          <p className="mt-6 text-[13px] text-muted">Placeholder story built from the store's public details. Swap in the founder's own words.</p>
        </Reveal>
      </section>
    </>
  )
}

const FAQS = [
  ['How long does delivery take?', 'Orders within Abuja arrive the next day. Interstate delivery takes 3 to 7 business days after dispatch, and we dispatch the next day.'],
  ['Is delivery free?', `Yes, on orders of ${naira(STORE.freeAt)} and above. Your cart shows how close you are.`],
  ['Can I try frames on in person?', 'We hold pop-up events in Abuja with try-ons, discounts and freebies. Leave your email on the home page to hear about the next one.'],
  ['Do you have anti-bluelight glasses?', 'Yes. Our clear frame collections for men and women include anti-bluelight options. Ask on WhatsApp if you want help choosing.'],
  ['How do I order?', 'Add frames to your cart and check out, or send us a message on WhatsApp and we will help you place the order.'],
  ['Can I return my order?', <>See our return policy for what can be returned and how. <a href="#returns" className="border-b-[1.5px] border-current font-semibold text-ink">Read the policy</a></>]
]
export function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <>
      <Head crumb="FAQs" title="Questions, answered" />
      <section className="wrap grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-14">
        <div>
          <div className="glass rounded-[24px] p-6">
            <MessageCircle className="text-tang" size={28} strokeWidth={1.7} />
            <h2 className="mt-3 text-2xl">Can't find your answer?</h2>
            <p className="mt-2 text-muted">We usually reply on WhatsApp within about 10 minutes.</p>
            <Btn href={`https://wa.me/${STORE.wa}`} target="_blank" rel="noopener" variant="tang" magnetic className="mt-5">Chat with us</Btn>
          </div>
        </div>
        <div className="border-t border-line">
          {FAQS.map(([q, a], i) => (
            <div key={i} className="border-b border-line">
              <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i} className="flex w-full items-center justify-between gap-4 py-5 text-left font-serif text-xl">
                {q}
                <motion.span animate={{ rotate: open === i ? 135 : 0 }} transition={spring} className={`grid h-8 w-8 flex-none place-items-center rounded-full transition-colors ${open === i ? 'bg-tang text-tang-ink' : 'bg-sunk'}`}><Plus size={16} /></motion.span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                    <p className="max-w-[62ch] pb-5 text-muted">{a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

export function Returns() {
  const S = ({ t, children }) => <><h2 className="mb-3 mt-10 text-[28px]">{t}</h2><p className="text-[17px] text-muted">{children}</p></>
  return (
    <>
      <Head crumb="Return policy" title="Return policy" />
      <section className="wrap"><div className="max-w-3xl">
        <p className="glass rounded-2xl px-4 py-3 text-[13px] text-muted">Sample layout. The wording below is placeholder text; the live page keeps the store's current policy.</p>
        <S t="Before you return">Contact us first on WhatsApp or by phone with your order details, so we can tell you what's possible and how to send the item back.</S>
        <S t="Condition of items">Returned frames should be unworn, undamaged and in their original packaging.</S>
        <S t="Refunds and exchanges">Once we receive and check the item, we'll confirm whether you get an exchange, store credit or a refund, and how long it will take.</S>
        <S t="Need help?">Call {STORE.phone} or <a href="#contact" className="border-b-[1.5px] border-current font-semibold text-ink">contact us</a>.</S>
      </div></section>
    </>
  )
}

export function Contact() {
  const [errs, setErrs] = useState({})
  const [note, setNote] = useState('')
  const fields = [['name', 'Name', 'text', 'name', 'Your full name'], ['phone', 'Phone number', 'tel', 'tel', '0801 234 5678'], ['email', 'Email address', 'email', 'email', 'you@example.com']]
  const submit = e => {
    e.preventDefault()
    const f = new FormData(e.currentTarget), next = {}
    for (const k of ['name', 'phone', 'email', 'message']) if (!String(f.get(k) || '').trim()) next[k] = 'This field is required.'
    if (!next.email && !/^\S+@\S+\.\S+$/.test(f.get('email'))) next.email = 'Enter a valid email address.'
    setErrs(next); setNote(Object.keys(next).length ? '' : 'Prototype: messages are not sent yet. Reach the store on WhatsApp for now.')
  }
  const Info = ({ I, t, v, children }) => <div className="flex gap-4 p-6"><I size={22} strokeWidth={1.7} className="mt-1 flex-none text-tang" /><div><h4 className="text-[13px] font-semibold text-mint">{t}</h4><p className="font-serif text-xl">{v}</p>{children}</div></div>
  return (
    <>
      <Head crumb="Contact" title="Talk to us" sub="Questions about a frame, an order or delivery? Send a message, call, or chat with us on WhatsApp." />
      <section className="wrap grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-12">
        <div className="divide-y divide-forest-line self-start overflow-hidden rounded-[24px] bg-forest text-sand">
          <Info I={MapPin} t="Visit us" v="Abuja, FCT" />
          <Info I={Phone} t="Call us" v={STORE.phone} />
          <Info I={MessageCircle} t="WhatsApp" v="Replies in about 10 minutes"><Btn href={`https://wa.me/${STORE.wa}`} target="_blank" rel="noopener" variant="tang" magnetic className="mt-4">Start a chat</Btn></Info>
        </div>
        <form noValidate onSubmit={submit} className="glass grid grid-cols-1 gap-4 rounded-[24px] p-6 sm:p-8">
          <h2 className="text-[28px]">Send a message</h2>
          {fields.map(([n, l, t, a, ph]) => (
            <label key={n} className="grid grid-cols-1 gap-1.5 text-sm font-medium">{l}
              <input name={n} type={t} autoComplete={a} placeholder={ph} className="field" onChange={() => errs[n] && setErrs({ ...errs, [n]: '' })} aria-invalid={!!errs[n]} />
              {errs[n] && <span className="text-[13px] text-[#B3261E]">{errs[n]}</span>}
            </label>
          ))}
          <label className="grid grid-cols-1 gap-1.5 text-sm font-medium">Message
            <textarea name="message" rows={5} placeholder="Tell us which frame you're asking about" className="field" onChange={() => errs.message && setErrs({ ...errs, message: '' })} aria-invalid={!!errs.message} />
            {errs.message && <span className="text-[13px] text-[#B3261E]">{errs.message}</span>}
          </label>
          <Btn className="justify-self-start">Send message <ArrowRight size={18} /></Btn>
          <p className="min-h-[20px] text-[13px] text-muted" aria-live="polite">{note}</p>
        </form>
      </section>
    </>
  )
}

export function Account() {
  const [step, setStep] = useState(1)
  const [err, setErr] = useState('')
  const otp = useRef([])
  return (
    <>
      <section className="wrap pt-10"><Crumb items={[['Account']]} /></section>
      <section className="wrap grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
        <div className="glass rounded-[28px] p-6 sm:p-10">
          <h1 className="text-[36px] lg:text-[44px]">Sign in or create an account</h1>
          <p className="mb-7 mt-2.5 text-muted">Enter your email and we'll send you a 6-digit code. No password needed.</p>
          <form noValidate className="grid grid-cols-1 gap-4" onSubmit={e => {
            e.preventDefault()
            if (step === 1) { if (!/^\S+@\S+\.\S+$/.test(e.currentTarget.email.value.trim())) return setErr('Enter a valid email address.'); setErr(''); setStep(2); setTimeout(() => otp.current[0]?.focus(), 50) }
          }}>
            <label className="grid grid-cols-1 gap-1.5 text-sm font-medium">Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" className="field" onChange={() => setErr('')} />{err && <span className="text-[13px] text-[#B3261E]">{err}</span>}</label>
            <AnimatePresence>
              {step === 2 && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="overflow-hidden">
                  <span className="mb-1.5 block text-sm font-medium">Enter the code</span>
                  <div className="flex gap-2">{[0, 1, 2, 3, 4, 5].map(i => (
                    <input key={i} ref={el => (otp.current[i] = el)} inputMode="numeric" maxLength={1} aria-label={`Digit ${i + 1}`} className="field h-14 w-12 p-0 text-center text-xl"
                      onChange={e => { e.target.value = e.target.value.replace(/\D/g, ''); if (e.target.value) otp.current[i + 1]?.focus() }}
                      onKeyDown={e => { if (e.key === 'Backspace' && !e.currentTarget.value) otp.current[i - 1]?.focus() }} />
                  ))}</div>
                </motion.div>
              )}
            </AnimatePresence>
            <Btn className="justify-self-start">{step === 1 ? 'Get code' : 'Sign in'}</Btn>
            {step === 2 && <p className="text-[13px] text-muted">Prototype: no code is sent. Sign-in connects to Bumpa in the live build.</p>}
          </form>
        </div>
        <div className="hidden overflow-hidden rounded-[28px] bg-forest p-10 text-sand lg:flex lg:flex-col lg:justify-end">
          <Mark className="mb-auto h-14 w-16 text-sand" />
          <h2 className="text-4xl">Your orders, saved frames and details in one place.</h2>
          <p className="mt-3 text-mint">Track deliveries, reorder favourites and check out faster next time.</p>
        </div>
      </section>
    </>
  )
}

export function Wishlist() {
  const { wish } = useStore()
  const items = PRODUCTS.filter(p => wish.has(p.id))
  return (
    <>
      <Head crumb="Wishlist" title="Your wishlist" />
      <section className="wrap">
        <Grid items={items} empty={<>
          <div className="glass mx-auto mb-5 grid h-20 w-20 place-items-center rounded-full text-tang"><HeartIcon size={30} strokeWidth={1.6} /></div>
          <h3 className="text-2xl">Save the frames you love</h3><p className="mb-5 mt-2 text-muted">Tap the heart on any product and it'll appear here.</p><Btn href="#shop">Browse the shop</Btn></>} />
      </section>
    </>
  )
}
