{
const { C, cols, products, phone, wa, freeAt } = window.AC;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const naira = n => '₦' + Math.round(n).toLocaleString('en-NG');
const byId = id => products.find(p => p.id === id);
const colOf = id => cols.find(c => c.id === id);
const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (fine) document.documentElement.classList.add('fine');
const icon = (n, cls = '') => `<svg class="${cls}" aria-hidden="true"><use href="#i-${n}"/></svg>`;

/* ---------------- storage ---------------- */
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch {} };
let cart = load('ac-cart', []).filter(l => byId(l.id));
let wish = new Set(load('ac-wish', []).filter(byId));

/* ---------------- glasses illustration ---------------- */
let uid = 0;
function lens(shape, cx, cy, s) {
  const X = d => (cx + s * d).toFixed(1), Y = d => (cy + d).toFixed(1);
  switch (shape) {
    case 'round': return `M${cx - 33} ${cy}a33 33 0 1 0 66 0a33 33 0 1 0-66 0Z`;
    case 'oval': return `M${cx - 40} ${cy}a40 30 0 1 0 80 0a40 30 0 1 0-80 0Z`;
    case 'rect': case 'rimless': return rr(cx - 42, cy - 25, 84, 50, 12);
    case 'bold': return `M${X(-44)} ${Y(-26)}Q${X(-44)} ${Y(-34)} ${X(-34)} ${Y(-34)}H${X(36)}Q${X(46)} ${Y(-34)} ${X(46)} ${Y(-22)}Q${X(44)} ${Y(30)} ${X(8)} ${Y(32)}Q${X(-40)} ${Y(32)} ${X(-44)} ${Y(-26)}Z`;
    case 'cateye': case 'rimcat': return `M${X(-38)} ${Y(-20)}Q${X(0)} ${Y(-32)} ${X(46)} ${Y(-34)}Q${X(44)} ${Y(14)} ${X(16)} ${Y(28)}Q${X(-22)} ${Y(36)} ${X(-36)} ${Y(12)}Q${X(-42)} ${Y(-6)} ${X(-38)} ${Y(-20)}Z`;
    case 'aviator': return `M${X(-36)} ${Y(-26)}H${X(36)}Q${X(46)} ${Y(-26)} ${X(42)} ${Y(4)}Q${X(34)} ${Y(38)} ${X(2)} ${Y(36)}Q${X(-34)} ${Y(34)} ${X(-39)} ${Y(-4)}Q${X(-42)} ${Y(-26)} ${X(-36)} ${Y(-26)}Z`;
    default: return rr(cx - 39, cy - 31, 78, 62, 15);
  }
}
const rr = (x, y, w, h, r) => `M${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x + r}Q${x} ${y + h} ${x} ${y + h - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z`;

function glassesG({ shape = 'square', color = 'black', sun = false }) {
  const c = C[color] || C.black, id = 'g' + (++uid);
  const rim = shape === 'rimless' || shape === 'rimcat';
  const metal = c.metal || rim;
  const sw = rim ? 0 : metal ? 3.6 : 8.5;
  const stroke = c.tort ? `url(#${id}t)` : c.frame;
  const lf = sun ? (c.metal ? '#3B3324' : '#1C2421') : '#F4F7F6';
  const lo = sun ? .9 : .45;
  const L = lens(shape, 70, 54, -1), R = lens(shape, 170, 54, 1);
  const defs = `<defs>${c.tort ? `<pattern id="${id}t" width="22" height="22" patternUnits="userSpaceOnUse"><rect width="22" height="22" fill="#5B3720"/><circle cx="5" cy="6" r="5" fill="#8A5A2E"/><circle cx="16" cy="15" r="6" fill="#2E1A0E"/><circle cx="17" cy="4" r="2.5" fill="#B07A3E"/><circle cx="4" cy="18" r="3" fill="#3A2213"/></pattern>` : ''}<clipPath id="${id}c"><path d="${L}"/><path d="${R}"/></clipPath></defs>`;
  const bridge = metal
    ? `<path d="M106 47Q120 37 134 47" fill="none" stroke="${c.frame}" stroke-width="3.2" stroke-linecap="round"/>${shape === 'aviator' || shape === 'round' ? `<path d="M100 27Q120 22 140 27" fill="none" stroke="${c.frame}" stroke-width="2.6" stroke-linecap="round"/>` : ''}<circle cx="111" cy="64" r="3" fill="none" stroke="${c.frame}" stroke-width="1.4"/><circle cx="129" cy="64" r="3" fill="none" stroke="${c.frame}" stroke-width="1.4"/>`
    : `<path d="M104 45Q120 33 136 45" fill="none" stroke="${stroke}" stroke-width="9" stroke-linecap="round"/>`;
  const temples = `<path d="M30 ${shape === 'cateye' || shape === 'rimcat' ? 26 : 31}L8 27M210 ${shape === 'cateye' || shape === 'rimcat' ? 26 : 31}L232 27" stroke="${metal ? c.frame : stroke}" stroke-width="${metal ? 3.4 : 8}" stroke-linecap="round" fill="none"/>`;
  const glare = `<g clip-path="url(#${id}c)" opacity="${sun ? .22 : .7}"><path d="M20 30 80 -10 96 -10 36 40Z M120 30 180 -10 196 -10 136 40Z" fill="#fff"/><path d="M28 76 92 40 98 44 34 82Z M128 76 192 40 198 44 134 82Z" fill="#fff" opacity=".5"/></g>`;
  const lenses = `<path d="${L}${R}" fill="${lf}" fill-opacity="${lo}"/>`;
  const rimLine = rim ? `<path d="${L}${R}" fill="none" stroke="${c.frame}" stroke-width="1.3" opacity=".7"/>` : `<path d="${L}${R}" fill="none" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`;
  return `${defs}<ellipse cx="120" cy="104" rx="92" ry="5" fill="#0F3B2E" opacity=".1"/>${temples}${lenses}${glare}${rimLine}${bridge}`;
}
const VIEWS = { front: '0 0 240 112', close: '28 6 128 96', tilt: '0 0 240 112' };
function glasses(p, color, view = 'front', extra = '') {
  const g = glassesG({ shape: p.shape, color: color || p.colors[0], sun: p.sun });
  const inner = view === 'tilt' ? `<g transform="translate(120 56) rotate(-9) scale(.86 .82) translate(-120 -56)">${g}</g>` : g;
  return `<svg viewBox="${VIEWS[view]}" role="img" aria-label="${p.name}${color ? ', ' + C[color].name : ''}" ${extra}>${inner}</svg>`;
}

/* ---------------- tiny motion helpers ---------------- */
function countTo(el, to, fmt = n => n, dur = 900) {
  const from = +el.dataset.v || 0; el.dataset.v = to;
  cancelAnimationFrame(el._raf);
  if (calm) { el.textContent = fmt(to); return }
  const t0 = performance.now();
  const step = t => {
    const k = Math.min(1, (t - t0) / dur), e = 1 - (1 - k) ** 4;
    el.textContent = fmt(from + (to - from) * e);
    if (k < 1) el._raf = requestAnimationFrame(step);
  };
  el._raf = requestAnimationFrame(step);
}
// 10 animated sorting (FLIP); new animations cancel running ones, so it's interruptible (12)
function flip(box, render) {
  const before = new Map($$('[data-k]', box).map(n => [n.dataset.k, n.getBoundingClientRect()]));
  render();
  if (calm) return;
  $$('[data-k]', box).forEach((n, i) => {
    n.getAnimations().forEach(a => a.cancel());
    const b = before.get(n.dataset.k), a = n.getBoundingClientRect();
    if (b) {
      const dx = b.left - a.left, dy = b.top - a.top;
      if (dx || dy) n.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: 'none' }], { duration: 650, easing: 'cubic-bezier(.22,1,.36,1)' });
    } else n.animate([{ opacity: 0, transform: 'scale(.9) translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 500, delay: Math.min(i, 8) * 35, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' });
  });
}
// 02 tab indicator
function tabs(el, onPick) {
  const ind = document.createElement('i'); ind.className = 'ind'; el.prepend(ind);
  const place = (instant) => {
    const b = $('[aria-selected=true]', el); if (!b) return;
    if (instant) ind.style.transition = 'none';
    ind.style.width = b.offsetWidth + 'px'; ind.style.transform = `translateX(${b.offsetLeft - 4}px)`;
    ind.style.left = '4px';
    if (instant) { ind.offsetWidth; ind.style.transition = '' }
  };
  el.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || b.getAttribute('aria-selected') === 'true') return;
    $$('button', el).forEach(x => x.setAttribute('aria-selected', x === b));
    place(); b.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' }); onPick(b.dataset.v);
  });
  new ResizeObserver(() => place(true)).observe(el);
  requestAnimationFrame(() => place(true));
}
// 05 magnetic buttons
function magnets(root) {
  if (!fine || calm) return;
  $$('.mag', root).forEach(b => {
    b.addEventListener('pointermove', e => {
      const r = b.getBoundingClientRect();
      b.style.transition = 'transform .15s ease-out,background .2s';
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .22}px,${(e.clientY - r.top - r.height / 2) * .35}px)`;
    });
    b.addEventListener('pointerleave', () => { b.style.transition = ''; b.style.transform = '' });
  });
}
// 06 spotlight
document.addEventListener('pointermove', e => {
  const c = fine && e.target.closest?.('.card'); if (!c) return;
  const r = c.getBoundingClientRect();
  c.style.setProperty('--mx', e.clientX - r.left + 'px'); c.style.setProperty('--my', e.clientY - r.top + 'px');
});
// reveal + counters on scroll
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  const t = e.target; io.unobserve(t);
  if (t.dataset.count) countTo(t, +t.dataset.count, n => (t.dataset.pre || '') + Math.round(n) + (t.dataset.suf || ''), 1400);
  else t.classList.add('in');
}), { threshold: .15 });
const watch = root => $$('.rv,[data-count]', root).forEach(n => { if (n.dataset.count && !calm) { n.dataset.v = 0; n.textContent = (n.dataset.pre || '') + 0 + (n.dataset.suf || '') } io.observe(n) });

/* ---------------- toasts (13 undo) ---------------- */
function toast(msg, undo) {
  const t = document.createElement('div'); t.className = 'toast' + (undo ? '' : ' plain');
  t.innerHTML = `<span></span>${undo ? '<button>Undo</button><i class="tm"></i>' : ''}`;
  t.firstChild.textContent = msg;
  $('#toasts').append(t);
  const ms = undo ? 5000 : 2600;
  t.animate([{ opacity: 0, transform: 'translateY(20px) scale(.95)' }, { opacity: 1, transform: 'none' }], { duration: 400, easing: 'cubic-bezier(.34,1.56,.64,1)' });
  if (undo) $('.tm', t).animate([{ transform: 'scaleX(1)' }, { transform: 'scaleX(0)' }], { duration: ms, fill: 'forwards' });
  const bye = () => { clearTimeout(timer); const a = t.animate([{ opacity: 1 }, { opacity: 0, transform: 'translateY(12px) scale(.96)' }], { duration: 250, fill: 'forwards' }); a.onfinish = () => t.remove() };
  const timer = setTimeout(bye, ms);
  if (undo) $('button', t).onclick = () => { undo(); bye() };
}

/* ---------------- cart ---------------- */
const cartQty = () => cart.reduce((s, l) => s + l.qty, 0);
const cartSum = () => cart.reduce((s, l) => s + l.qty * byId(l.id).price, 0);
function setBadge(el, n) {
  el.classList.toggle('show', n > 0);
  const was = +el.dataset.v || 0;
  countTo(el, n, Math.round, 500);
  if (n > was) { el.classList.remove('bump'); el.offsetWidth; el.classList.add('bump') }
}
function addToCart(id, color, qty = 1) {
  const p = byId(id); if (!p || p.out) return;
  color = color || p.colors[0];
  const l = cart.find(x => x.id === id && x.color === color);
  l ? l.qty += qty : cart.push({ id, color, qty });
  save('ac-cart', cart); renderCart();
}
function renderCart(fresh) {
  const n = cartQty(), sum = cartSum();
  setBadge($('#cartCount'), n);
  $('#cartN').textContent = n ? `(${n} item${n > 1 ? 's' : ''})` : '';
  const body = $('#cartBody');
  if (!cart.length) {
    body.innerHTML = `<div class="dr-empty">${glasses(byId('vintage-aviator-sunnies'), 'gold')}<h3>Your cart is ready when you are</h3><p>Pick a frame you love and it'll wait here.</p><a class="btn btn-forest" href="#shop" data-close>Start shopping</a></div>`;
  } else {
    body.innerHTML = cart.map((l, i) => { const p = byId(l.id); return `<div class="line" data-k="${l.id}-${l.color}">
      <a class="th" href="#p-${p.id}" data-close>${glasses(p, l.color)}</a>
      <div><a class="nm" href="#p-${p.id}" data-close>${p.name}</a><div class="meta">${C[l.color].name}</div>
        <div class="qty"><button data-q="-1" data-i="${i}" aria-label="Fewer">−</button><output>${l.qty}</output><button data-q="1" data-i="${i}" aria-label="More">+</button></div></div>
      <div><div class="price">${naira(p.price * l.qty)}</div><button class="rm" data-rm="${i}">Remove</button></div></div>` }).join('');
    if (fresh) { const el = $(`[data-k="${fresh}"]`, body); el?.animate([{ background: 'rgba(255,107,44,.18)', opacity: 0, transform: 'translateX(30px)' }, { background: 'transparent', opacity: 1, transform: 'none' }], { duration: 600, easing: 'cubic-bezier(.22,1,.36,1)' }) }
  }
  $('#cartFoot').style.display = cart.length ? '' : 'none';
  countTo($('#subtotal'), sum, naira, 600);
  const left = freeAt - sum;
  $('#shipMsg').innerHTML = left > 0 ? `Add <b>${naira(left)}</b> more for free delivery` : '<b>You get free delivery</b>';
  $('#shipBar').style.width = Math.min(100, sum / freeAt * 100) + '%';
}
$('#cartBody').addEventListener('click', e => {
  const q = e.target.closest('[data-q]'), rm = e.target.closest('[data-rm]');
  if (q) {
    const l = cart[+q.dataset.i]; l.qty += +q.dataset.q;
    if (l.qty < 1) { l.qty = 1; return removeLine(+q.dataset.i) }
    save('ac-cart', cart); renderCart();
  }
  if (rm) removeLine(+rm.dataset.rm);
});
function removeLine(i) {
  const row = $$('.line', $('#cartBody'))[i], gone = cart[i];
  const done = () => {
    cart.splice(i, 1); save('ac-cart', cart); renderCart();
    toast(`${byId(gone.id).name} removed`, () => { cart.splice(Math.min(i, cart.length), 0, gone); save('ac-cart', cart); renderCart(`${gone.id}-${gone.color}`) });
  };
  if (calm || !row) return done();
  const h = row.offsetHeight;
  row.animate([{ height: h + 'px', opacity: 1 }, { height: h + 'px', opacity: 0, transform: 'translateX(-40px)', offset: .5 }, { height: '0px', opacity: 0, paddingTop: 0, paddingBottom: 0, borderWidth: 0 }], { duration: 450, easing: 'cubic-bezier(.22,1,.36,1)' }).onfinish = done;
}
$('#checkout').onclick = () => toast('In the live build, checkout hands off to the Bumpa store');

/* ---------------- drawers, menu, search ---------------- */
let openEl = null;
function open(el) {
  if (openEl && openEl !== el) close(true);
  openEl = el; el.classList.add('on'); el.setAttribute('aria-hidden', 'false');
  if (el.classList.contains('drawer')) $('#scrim').classList.add('on');
  document.body.style.overflow = 'hidden';
  if (el.id === 'menu') { document.body.classList.add('menu-open'); $('#menuBtn').setAttribute('aria-expanded', true) }
  setTimeout(() => (el.id === 'search' ? $('#q') : $('[data-close]', el))?.focus({ preventScroll: true }), 60);
}
function close(keep) {
  if (!openEl) return;
  openEl.classList.remove('on'); openEl.setAttribute('aria-hidden', 'true');
  $('#scrim').classList.remove('on'); document.body.classList.remove('menu-open');
  $('#menuBtn').setAttribute('aria-expanded', false);
  if (!keep) document.body.style.overflow = '';
  openEl = null;
}
$('#cartBtn').onclick = () => openEl?.id === 'cart' ? close() : open($('#cart'));
$('#menuBtn').onclick = () => openEl?.id === 'menu' ? close() : open($('#menu'));
$$('[data-search]').forEach(b => b.onclick = () => { open($('#search')); runSearch() });
$('#scrim').onclick = () => close();
document.addEventListener('click', e => { if (e.target.closest('[data-close]')) close() });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { close(); dd(false) } });

function runSearch() {
  const q = $('#q').value.trim().toLowerCase();
  const hits = products.filter(p => !q || (p.name + ' ' + colOf(p.col).name).toLowerCase().includes(q)).slice(0, 12);
  $('#sres').innerHTML = hits.length ? hits.map(p => `<a href="#p-${p.id}" data-close><span class="th">${glasses(p)}</span><span><b style="display:block;font-weight:600">${p.name}</b><span class="small">${naira(p.price)}</span></span></a>`).join('') : `<p class="small">Nothing matches “${q.replace(/[<>&"]/g, '')}”. Try “cateye” or “aviator”.</p>`;
}
$('#q').addEventListener('input', runSearch);

// collections dropdown + mobile menu
const colCount = id => products.filter(p => p.col === id).length;
$('#ddPanel').innerHTML = cols.map(c => `<a href="#c-${c.id}">${c.name}<span>${colCount(c.id)}</span></a>`).join('');
const ddw = $('#dd');
const dd = v => { ddw.classList.toggle('open', v); $('.dd', ddw).setAttribute('aria-expanded', v) };
$('.dd', ddw).onclick = () => dd(!ddw.classList.contains('open'));
if (fine) { ddw.onmouseenter = () => dd(true); ddw.onmouseleave = () => dd(false) }
$('#ddPanel').onclick = () => dd(false);
$('#mnav').innerHTML = `<a href="#home" data-close>Home ${icon('right', 'x')}</a><a href="#shop" data-close>Shop all ${icon('right')}</a>
  <button aria-expanded="false" id="mcol">Collections ${icon('down')}</button><div class="sub-l"><div>${cols.map(c => `<a href="#c-${c.id}" data-close>${c.name}</a>`).join('')}</div></div>
  <a href="#arrivals" data-close>Just arrived ${icon('right')}</a><a href="#wishlist" data-close>Wishlist ${icon('right')}</a><a href="#account" data-close>Account ${icon('right')}</a><a href="#about" data-close>About ${icon('right')}</a><a href="#faq" data-close>FAQs ${icon('right')}</a><a href="#contact" data-close>Contact ${icon('right')}</a>`;
$('#mcol').onclick = e => { const b = e.currentTarget, s = b.nextElementSibling, o = !s.classList.contains('open'); s.classList.toggle('open', o); b.setAttribute('aria-expanded', o) };

// header + announcement
addEventListener('scroll', () => $('#hdr').classList.toggle('scrolled', scrollY > 8), { passive: true });
{ let i = 0; const ul = $('#ann'), n = ul.children.length; setInterval(() => { i = (i + 1) % n; ul.style.transform = `translateY(${-38 * i}px)` }, 3800) }

/* ---------------- wishlist (07 heart morph) ---------------- */
const heart = p => `<button class="hbtn heart ${wish.has(p.id) ? 'on' : ''}" data-wish="${p.id}" aria-pressed="${wish.has(p.id)}" aria-label="Save ${p.name}">${icon('heart')}</button>`;
document.addEventListener('click', e => {
  const b = e.target.closest('[data-wish]'); if (!b) return;
  e.preventDefault(); e.stopPropagation();
  const id = b.dataset.wish, on = !wish.has(id);
  on ? wish.add(id) : wish.delete(id); save('ac-wish', [...wish]);
  $$(`[data-wish="${id}"]`).forEach(x => { x.classList.toggle('on', on); x.setAttribute('aria-pressed', on) });
  setBadge($('#wishCount'), wish.size);
  toast(on ? 'Saved to your wishlist' : 'Removed from your wishlist');
  if (!on && route.name === 'wishlist') render('wishlist', 0);
});

/* ---------------- cards (08 expanding quick add, 11 drag to cart) ---------------- */
const card = p => `<article class="card" data-k="${p.id}" ${fine && !p.out ? 'draggable="true"' : ''}>
  <a class="pic" href="#p-${p.id}" tabindex="-1" aria-hidden="true">${glasses(p)}</a>
  ${p.out ? '<span class="tag out">Out of stock</span>' : p.isNew ? '<span class="tag new">New</span>' : ''}${heart(p)}
  <div class="body"><a class="nm" href="#p-${p.id}">${p.name}</a><span class="meta">${colOf(p.col).short}</span>
    <div class="dots">${p.colors.map(c => `<i style="background:${C[c].swatch}" title="${C[c].name}"></i>`).join('')}</div>
    <div class="row"><span class="price">${naira(p.price)}</span>
      <button class="qadd" data-add="${p.id}" ${p.out ? 'disabled aria-label="Out of stock"' : `aria-label="Add ${p.name} to cart"`}>${icon(p.out ? 'x' : 'plus')}<span>${p.out ? 'Sold out' : 'Add to cart'}</span></button></div></div></article>`;
document.addEventListener('click', e => {
  const b = e.target.closest('[data-add]'); if (!b) return;
  addToCart(b.dataset.add);
  b.classList.add('done'); $('use', b).setAttribute('href', '#i-check'); $('span', b).textContent = 'Added';
  clearTimeout(b._t); b._t = setTimeout(() => { b.classList.remove('done'); $('use', b).setAttribute('href', '#i-plus'); $('span', b).textContent = 'Add to cart' }, 1600);
});
document.addEventListener('click', e => {
  const c = e.target.closest('.card'); if (!c || e.target.closest('a,button')) return;
  location.hash = 'p-' + c.dataset.k;
});
document.addEventListener('dragstart', e => {
  const c = e.target.closest?.('.card[draggable]'); if (!c) return;
  e.dataTransfer.setData('text/plain', c.dataset.k); e.dataTransfer.effectAllowed = 'copy';
  c.classList.add('dragging'); $('#cartBtn').classList.add('drop-on');
});
document.addEventListener('dragend', e => { e.target.closest?.('.card')?.classList.remove('dragging'); $('#cartBtn').classList.remove('drop-on') });
$('#cartBtn').addEventListener('dragover', e => { e.preventDefault(); e.dataTransfer.dropEffect = 'copy' });
$('#cartBtn').addEventListener('drop', e => {
  e.preventDefault(); $('#cartBtn').classList.remove('drop-on');
  const id = e.dataTransfer.getData('text/plain'); if (byId(id)) { addToCart(id); toast(byId(id).name + ' added to cart') }
});

/* ---------------- views ---------------- */
const heroArt = () => {
  const p = byId('premium-vegas-sunnies');
  return `<svg viewBox="0 0 600 560" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><filter id="soft"><feGaussianBlur stdDeviation="10"/></filter></defs>
    <g fill="#0F3B2E" opacity=".1" filter="url(#soft)">
      <path d="M640 -20C520 40 430 120 380 230c60-60 150-120 260-140Z"/><path d="M600 80C500 120 420 190 380 280c70-40 150-80 240-90Z"/>
      <path d="M560 -40C470 10 400 80 360 160c50-30 110-70 200-90Z"/><path d="M420 -30c-20 60-10 130 40 190-10-70 0-130 20-190Z"/></g>
    <rect x="80" y="380" width="460" height="260" rx="26" fill="#E8DECD"/><ellipse cx="310" cy="380" rx="230" ry="26" fill="#DED2BE"/>
    <ellipse cx="320" cy="378" rx="180" ry="12" fill="#0F3B2E" opacity=".14" filter="url(#soft)"/>
    <g class="glass" transform="translate(70 196) scale(2.1)">${glassesG({ shape: p.shape, color: 'tort', sun: true })}</g></svg>`;
};
const seal = `<svg class="seal" viewBox="0 0 120 120" aria-hidden="true"><defs><path id="sc" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0"/></defs><circle cx="60" cy="60" r="58" fill="#0F3B2E"/><text font-size="11.5" font-family="Inter" font-weight="600" letter-spacing="2.2" fill="#F3EDE3"><textPath href="#sc">BRINGING YOU CLASSIC TRENDS · AC ·</textPath></text><use href="#mark" x="40" y="42" width="40" height="34" style="color:#F3EDE3"/></svg>`;
const colArt = (c, i) => {
  const p = products.find(x => x.col === c.id) || { shape: 'round', colors: ['gold'], sun: false, name: c.name };
  const bgs = ['#0F3B2E', '#1F4A3B', '#164A3A', '#2A5546', '#0F3B2E', '#1F4A3B', '#164A3A'];
  return `<svg class="art" viewBox="0 0 300 440" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="300" height="440" fill="${bgs[i]}"/>
    <circle cx="${i % 2 ? 60 : 250}" cy="${90 + i * 18}" r="${120 + i * 6}" fill="#F3EDE3" opacity=".06"/>
    <g transform="translate(-40 ${130 + (i % 3) * 14}) rotate(${-14 + i * 4} 190 60) scale(1.6)">${glassesG({ shape: c.id === 'accessories' ? 'round' : p.shape, color: c.id === 'accessories' ? 'gold' : p.colors[0] === 'black' ? 'tort' : p.colors[0], sun: p.sun })}</g></svg>`;
};
const crumb = (...a) => `<nav class="crumb" aria-label="Breadcrumb"><a href="#home">Home</a>${a.map(x => `<span>/</span>${x}`).join('')}</nav>`;
const filters = { all: () => true, sun: p => p.sun, frames: p => !p.sun, premium: p => p.col === 'premium' || p.col === 'titanium' };

const V = {
  home() {
    let pick = 'all';
    const arrivals = () => products.filter(p => p.isNew || true).filter(filters[pick]).slice(0, 8);
    const html = `
    <section class="wrap hero"><div class="hero-card">
      <div class="hero-copy">
        <h1>Premium everyday <em>eyewear</em>.</h1>
        <p>Sunglasses, clear and anti-bluelight frames, delivered next day across Abuja and nationwide in a few days.</p>
        <div class="hero-cta"><a class="btn btn-tang mag" href="#shop">Start shopping ${icon('arrow', 'arrow')}</a><a class="btn btn-line" href="#arrivals">See what's new</a></div>
        <div class="hero-meta"><span><b>${naira(Math.min(...products.map(p => p.price)))}</b>Frames from</span><span><b>${products.length}+</b>Styles in store</span><span><b>7</b>Collections</span></div>
      </div>
      <div class="hero-art">${heroArt()}${seal}</div></div>
      <div class="trust">
        <div><b><span data-count="1">1</span> day</b><span>Delivery within Abuja</span></div>
        <div><b><span data-count="7" data-pre="3–">3–7</span> days</b><span>Interstate, after dispatch</span></div>
        <div><b><span data-count="100" data-pre="₦" data-suf="K">₦100K</span></b><span>Free delivery from</span></div>
        <div><b><span data-count="10">10</span> <small>min</small></b><span>Typical WhatsApp reply</span></div>
      </div></section>

    <section class="wrap sec"><div class="sec-h rv"><div><h2>Shop by collection</h2><p>Seven edits, from everyday clear frames to titanium.</p></div><a class="link" href="#shop">View everything ${icon('arrow')}</a></div>
      <div class="cols rv">${cols.map((c, i) => `<a class="col" href="#c-${c.id}">${colArt(c, i)}<div class="cap"><div><b>${c.short}</b><br><span>${colCount(c.id) ? colCount(c.id) + ' styles' : 'Ask on WhatsApp'}</span></div><span class="go">${icon('arrow')}</span></div></a>`).join('')}</div></section>

    <section class="wrap" style="padding-bottom:clamp(56px,8vw,96px)"><div class="sec-h rv"><div><h2>Just arrived</h2><p>The newest frames and sunnies in the store.</p></div><div class="tabs" id="tabA" role="tablist">${[['all', 'All'], ['sun', 'Sunglasses'], ['frames', 'Clear frames'], ['premium', 'Premium']].map(([v, l], i) => `<button role="tab" data-v="${v}" aria-selected="${!i}">${l}</button>`).join('')}</div></div>
      <div class="grid" id="gridA"></div>
      <div style="text-align:center;margin-top:28px"><a class="btn btn-forest mag" href="#shop">See all ${products.length} styles ${icon('arrow', 'arrow')}</a></div></section>

    <section class="band sec"><div class="wrap">
      <div class="split rv">
        <div class="panel" style="background:#164A3A"><div><h2>See the world in a sharper light</h2><p>Clear and anti-bluelight frames for long days at the screen and everything after.</p></div><svg class="pa" viewBox="0 0 240 112" aria-hidden="true"><g transform="rotate(-6 120 56)">${glassesG({ shape: 'round', color: 'gold' })}</g></svg><div><a class="btn btn-tang mag" href="#c-women-clear">Women frames</a> <a class="btn btn-line" style="color:var(--sand)" href="#c-men-clear">Men frames</a></div></div>
        <div class="panel" style="background:#1F4A3B"><div><h2>Shades made for the Abuja sun</h2><p>Bold cateyes, aviators and premium sunnies with a classic edge.</p></div><svg class="pa" viewBox="0 0 240 112" aria-hidden="true"><g transform="rotate(5 120 56)">${glassesG({ shape: 'cateye', color: 'tort', sun: true })}</g></svg><div><a class="btn btn-tang mag" href="#c-women-sunglasses">Women sunnies</a> <a class="btn btn-line" style="color:var(--sand)" href="#c-men-sunglasses">Men sunnies</a></div></div>
      </div>
      <div class="feat rv">
        <div>${icon('lens')}<h3>A shape for every face</h3><p>Square, round, oval, cateye, aviator and rimless styles.</p></div>
        <div>${icon('sun')}<h3>Sun or screen</h3><p>Tinted sunglasses, plus clear and anti-bluelight frames for everyday wear.</p></div>
        <div>${icon('feather')}<h3>Premium and titanium</h3><p>Lightweight titanium frames and a premium line for something special.</p></div>
      </div></div></section>

    <section class="wrap sec"><div class="sub rv">
      <div><h2>Catch us at the next Abuja pop-up</h2><p>Try-ons, discounts and freebies in person. Leave your email and we'll tell you when and where.</p></div>
      <div><form id="subF" novalidate><label class="sr" for="subE">Email address</label><input id="subE" type="email" placeholder="you@example.com" autocomplete="email"><button class="btn btn-tang">Notify me</button></form><p class="note" id="subN"></p></div>
    </div></section>`;
    return { html, after(root) {
      const g = $('#gridA', root);
      const draw = () => g.innerHTML = arrivals().map(card).join('');
      draw(); tabs($('#tabA', root), v => { pick = v; flip(g, draw) });
      $('#subF', root).onsubmit = e => { e.preventDefault(); const v = $('#subE').value.trim(); $('#subN').textContent = /^\S+@\S+\.\S+$/.test(v) ? 'Prototype: sign-ups are not connected yet.' : 'Enter a valid email address.' };
    } };
  },

  list(kind, colId) {
    const col = colId && colOf(colId);
    const title = col ? col.name : kind === 'arrivals' ? 'Just arrived' : 'Shop all';
    const st = { type: 'all', stock: false, sale: false, sort: kind === 'arrivals' ? 'new' : 'top' };
    const base = () => products.filter(p => col ? p.col === col.id : kind === 'arrivals' ? p.isNew : true);
    const sorters = { top: (a, b) => b.sold - a.sold, new: (a, b) => a.order - b.order, hi: (a, b) => b.price - a.price, lo: (a, b) => a.price - b.price, az: (a, b) => a.name.localeCompare(b.name) };
    const items = () => base().filter(filters[st.type]).filter(p => !st.stock || !p.out).filter(() => !st.sale).sort(sorters[st.sort]);
    const html = `<section class="wrap page-h">${crumb(col ? '<a href="#shop">Shop</a>' : '', `<span>${title}</span>`).replace('<span>/</span><span>/</span>', '<span>/</span>')}
      <h1>${title}</h1><p class="small" style="margin-top:10px" id="cnt"></p></section>
      <section class="wrap"><div class="bar"><div class="chips">
        ${col ? '' : [['all', 'All'], ['sun', 'Sunglasses'], ['frames', 'Clear frames'], ['premium', 'Premium']].map(([v, l]) => `<button class="chip" data-t="${v}" aria-pressed="${v === 'all'}">${l}</button>`).join('')}
        <button class="chip" data-f="stock" aria-pressed="false">In stock</button><button class="chip" data-f="sale" aria-pressed="false">On sale</button></div>
        <label class="sel"><span class="sr">Sort by</span><select id="sort">${[['top', 'Top selling'], ['new', 'Newest'], ['lo', 'Price: low to high'], ['hi', 'Price: high to low'], ['az', 'Name: A to Z']].map(([v, l]) => `<option value="${v}" ${v === st.sort ? 'selected' : ''}>${l}</option>`).join('')}</select>${icon('down')}</label></div>
        ${fine ? '<p class="small" style="margin:-8px 0 16px">Tip: drag any product onto the bag icon to add it.</p>' : ''}
        <div class="grid" id="grid"></div></section>`;
    return { html, after(root) {
      const g = $('#grid', root);
      const draw = () => {
        const list = items();
        $('#cnt').textContent = `${list.length} style${list.length === 1 ? '' : 's'}`;
        g.innerHTML = list.length ? list.map(card).join('') : st.sale
          ? `<div class="empty"><h3>No sale running right now</h3><p>Sale pieces will show here when there's an offer on.</p><button class="btn btn-forest" data-clear>Show all styles</button></div>`
          : `<div class="empty"><h3>${col?.id === 'accessories' ? 'Accessories are coming soon' : 'Nothing matches those filters'}</h3><p>${col?.id === 'accessories' ? 'Ask about cases, chains and cleaning kits on WhatsApp.' : 'Try another filter or clear them.'}</p>${col?.id === 'accessories' ? `<a class="btn btn-forest" href="https://wa.me/${wa}" target="_blank" rel="noopener">Ask on WhatsApp</a>` : '<button class="btn btn-forest" data-clear>Clear filters</button>'}</div>`;
      };
      draw();
      root.addEventListener('click', e => {
        const t = e.target.closest('[data-t]'), f = e.target.closest('[data-f]'), c = e.target.closest('[data-clear]');
        if (t) { st.type = t.dataset.t; $$('[data-t]', root).forEach(x => x.setAttribute('aria-pressed', x === t)) }
        if (f) { st[f.dataset.f] = !st[f.dataset.f]; f.setAttribute('aria-pressed', st[f.dataset.f]) }
        if (c) { Object.assign(st, { type: 'all', stock: false, sale: false }); $$('[data-t]', root).forEach(x => x.setAttribute('aria-pressed', x.dataset.t === 'all')); $$('[data-f]', root).forEach(x => x.setAttribute('aria-pressed', false)) }
        if (t || f || c) flip(g, draw);
      });
      $('#sort', root).onchange = e => { st.sort = e.target.value; flip(g, draw) };
    } };
  },

  product(id) {
    const p = byId(id); if (!p) return V.missing();
    const col = colOf(p.col);
    let color = p.colors[0], qty = 1, idx = 0;
    const views = ['front', 'tilt', 'close'];
    const related = products.filter(x => x.col === p.col && x.id !== p.id).slice(0, 4);
    const html = `<section class="wrap page-h" style="padding-bottom:20px">${crumb('<a href="#shop">Shop</a>', `<a href="#c-${col.id}">${col.short}</a>`, `<span>${p.name}</span>`)}</section>
    <section class="wrap pdp">
      <div class="gal"><div class="slides" id="slides" tabindex="0" aria-label="Product images, use arrow keys"></div>
        <div class="gal-ctl"><div class="thumbs" id="thumbs"></div><div class="arrows"><button class="ibtn" data-go="-1" aria-label="Previous image">${icon('left')}</button><button class="ibtn" data-go="1" aria-label="Next image">${icon('right')}</button></div></div></div>
      <div class="info">
        <div style="display:flex;justify-content:space-between;gap:12px;align-items:start"><h1>${p.name}</h1>${heart(p).replace('heart ', '')}</div>
        <span class="price">${naira(p.price)}</span>
        <div class="stars"><svg viewBox="0 0 100 18" aria-hidden="true">${[0, 1, 2, 3, 4].map(i => `<path transform="translate(${i * 20} 0)" d="M9 1.5l2.3 4.8 5.2.7-3.8 3.6.9 5.2L9 13.3l-4.6 2.5.9-5.2L1.5 7l5.2-.7Z" fill="none" stroke="#B9AD98" stroke-width="1.3"/>`).join('')}</svg>No reviews yet</div>
        <div class="stock ${p.out ? 'no' : ''}"><i></i>${p.out ? 'Out of stock' : 'In stock'}</div>
        <div class="opt"><b>Colour: <span id="cname">${C[color].name}</span></b><div class="sw">${p.colors.map((c, i) => `<button data-c="${c}" aria-pressed="${!i}" aria-label="${C[c].name}"><i style="background:${C[c].swatch}"></i></button>`).join('')}</div></div>
        <div class="opt"><b>Quantity</b><div class="qty"><button data-n="-1" aria-label="Fewer">−</button><output id="qty">1</output><button data-n="1" aria-label="More">+</button></div></div>
        <div class="buy"><button class="btn btn-forest addbtn" id="addB" ${p.out ? 'disabled' : ''}><span class="ico">${icon('bag', 'bag')}${icon('check', 'ck')}</span><span class="lbl">${p.out ? 'Out of stock' : 'Add to cart'}</span></button><button class="btn btn-tang mag" id="buyB" ${p.out ? 'disabled' : ''}>Buy now ${icon('arrow', 'arrow')}</button></div>
        <div class="perks"><div>${icon('truck')}<span><b>Next-day delivery in Abuja.</b> 3 to 7 business days interstate.</span></div><div>${icon('shield')}<span>Free delivery on orders of ${naira(freeAt)} and above.</span></div><div>${icon('chat')}<span>Questions about fit? <a class="link" href="https://wa.me/${wa}" target="_blank" rel="noopener">Chat on WhatsApp</a></span></div></div>
        <div class="ptabs"><div class="tabs" id="ptab" role="tablist"><button role="tab" data-v="d" aria-selected="true">Description</button><button role="tab" data-v="i" aria-selected="false">Additional information</button></div><div class="ptab-body" id="pbody"></div></div>
      </div></section>
    ${related.length ? `<section class="wrap sec"><div class="sec-h"><h2>More from ${col.short.toLowerCase()}</h2><a class="link" href="#c-${col.id}">View collection ${icon('arrow')}</a></div><div class="grid">${related.map(card).join('')}</div></section>` : ''}`;
    return { html, after(root) {
      const sl = $('#slides', root), th = $('#thumbs', root);
      const drawGal = () => {
        sl.innerHTML = views.map(v => `<div>${glasses(p, color, v)}</div>`).join('');
        th.innerHTML = views.map((v, i) => `<button aria-label="Image ${i + 1}" aria-current="${i === idx}" data-ix="${i}">${glasses(p, color, v)}</button>`).join('');
        sl.scrollLeft = idx * sl.clientWidth;
      };
      drawGal();
      const go = i => { idx = (i + views.length) % views.length; sl.scrollTo({ left: idx * sl.clientWidth, behavior: calm ? 'auto' : 'smooth' }) };
      sl.addEventListener('scroll', () => { const i = Math.round(sl.scrollLeft / sl.clientWidth); if (i !== idx) idx = i; $$('button', th).forEach((b, j) => b.setAttribute('aria-current', j === idx)) }, { passive: true });
      sl.addEventListener('keydown', e => { if (e.key === 'ArrowRight') go(idx + 1); if (e.key === 'ArrowLeft') go(idx - 1) });
      root.addEventListener('click', e => {
        const g = e.target.closest('[data-go]'), t = e.target.closest('[data-ix]'), c = e.target.closest('[data-c]'), n = e.target.closest('[data-n]');
        if (g) go(idx + +g.dataset.go);
        if (t) go(+t.dataset.ix);
        if (c) {
          color = c.dataset.c; $('#cname').textContent = C[color].name;
          $$('[data-c]', root).forEach(x => x.setAttribute('aria-pressed', x === c));
          const a = sl.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(.96)' }], { duration: 160 });
          a.onfinish = () => { drawGal(); sl.animate([{ opacity: 0, transform: 'scale(1.03)' }, { opacity: 1, transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.22,1,.36,1)' }) };
        }
        if (n) { qty = Math.max(1, Math.min(20, qty + +n.dataset.n)); countTo($('#qty'), qty, Math.round, 250) }
      });
      // 11 drag: grab and throw the gallery with a mouse
      let sx = 0, sl0 = 0, down = false, moved = false;
      sl.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; moved = false; sx = e.clientX; sl0 = sl.scrollLeft; sl.setPointerCapture(e.pointerId) });
      sl.addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 3) { moved = true; sl.classList.add('grabbing') } sl.scrollLeft = sl0 - dx });
      const up = e => { if (!down) return; down = false; sl.classList.remove('grabbing'); if (!moved) return; const dx = e.clientX - sx; go(Math.abs(dx) > sl.clientWidth * .15 ? Math.round(sl0 / sl.clientWidth) + (dx < 0 ? 1 : -1) : Math.round(sl0 / sl.clientWidth)) };
      sl.addEventListener('pointerup', up); sl.addEventListener('pointercancel', up);
      addEventListener('resize', () => { sl.scrollLeft = idx * sl.clientWidth }, { passive: true });
      // 07 morphing add button
      const add = $('#addB', root);
      add.onclick = () => {
        addToCart(p.id, color, qty);
        add.classList.add('done'); $('.lbl', add).textContent = 'Added to cart';
        clearTimeout(add._t); add._t = setTimeout(() => { add.classList.remove('done'); $('.lbl', add).textContent = 'Add to cart' }, 1800);
      };
      $('#buyB', root).onclick = () => { addToCart(p.id, color, qty); open($('#cart')) };
      const body = $('#pbody', root);
      const tab = v => body.innerHTML = v === 'd'
        ? `<p>${p.name}, from our ${col.short.toLowerCase()} collection. ${p.sun ? 'Tinted lenses for bright days, in a frame that works from morning errands to evening plans.' : 'A clear-lens frame for everyday wear; ask about anti-bluelight lenses when you order.'}</p><p class="small" style="margin-top:10px">Sample description. The live site uses the store's own product copy.</p>`
        : `<dl><dt>Collection</dt><dd>${col.name}</dd><dt>Colours</dt><dd>${p.colors.map(c => C[c].name).join(', ')}</dd><dt>Lens</dt><dd>${p.sun ? 'Tinted sun lens' : 'Clear lens'}</dd><dt>Delivery</dt><dd>Next day in Abuja, 3 to 7 business days interstate</dd></dl>`;
      tab('d'); tabs($('#ptab', root), v => { body.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 300 }); tab(v) });
    } };
  },

  wishlist() {
    const list = products.filter(p => wish.has(p.id));
    return { html: `<section class="wrap page-h">${crumb('<span>Wishlist</span>')}<h1>Your wishlist</h1></section><section class="wrap"><div class="grid" id="grid">${list.length ? list.map(card).join('') : `<div class="empty"><h3>Save the frames you love</h3><p>Tap the heart on any product and it'll appear here.</p><a class="btn btn-forest" href="#shop">Browse the shop</a></div>`}</div></section>` };
  },

  account() {
    return { html: `<section class="wrap page-h">${crumb('<span>Account</span>')}</section><section class="wrap" style="max-width:520px"><div class="cbox"><div>
      <h2 style="font-size:32px">Sign in or create an account</h2><p class="small" style="font-family:var(--sans);margin:8px 0 22px">Enter your email and we'll send you a 6-digit code. No password needed.</p>
      <form class="form" id="authF" novalidate><label>Email address<input id="aE" type="email" autocomplete="email" placeholder="you@example.com"></label><span class="err" id="aErr"></span>
      <div id="otpW" hidden><label>Enter the code<div class="otp">${[0, 1, 2, 3, 4, 5].map(i => `<input inputmode="numeric" maxlength="1" aria-label="Digit ${i + 1}">`).join('')}</div></label></div>
      <button class="btn btn-forest" id="aB">Get code</button></form><p class="note" id="aN"></p></div></div></section>`,
      after(root) {
        let step = 1;
        $('#authF', root).onsubmit = e => {
          e.preventDefault();
          if (step === 1) {
            if (!/^\S+@\S+\.\S+$/.test($('#aE').value.trim())) return $('#aErr').textContent = 'Enter a valid email address.';
            $('#aErr').textContent = ''; step = 2; const w = $('#otpW'); w.hidden = false; w.animate([{ opacity: 0, transform: 'translateY(-8px)' }, { opacity: 1, transform: 'none' }], { duration: 400 });
            $('#aB').textContent = 'Sign in'; $('.otp input', root).focus();
            $('#aN').textContent = 'Prototype: no code is sent. Sign-in connects to Bumpa in the live build.';
          }
        };
        $('#aE', root).oninput = () => $('#aErr').textContent = '';
        $$('.otp input', root).forEach((inp, i, all) => {
          inp.oninput = () => { inp.value = inp.value.replace(/\D/g, ''); if (inp.value && all[i + 1]) all[i + 1].focus() };
          inp.onkeydown = e => { if (e.key === 'Backspace' && !inp.value && all[i - 1]) all[i - 1].focus() };
        });
      } };
  },

  about() {
    return { html: `<section class="wrap page-h">${crumb('<span>About</span>')}</section>
    <section class="wrap"><div class="about-hero"><svg style="position:absolute;right:-40px;bottom:-30px;width:min(420px,60%);color:#164A3A" aria-hidden="true"><use href="#mark"/></svg><div style="position:relative"><h1>Classic trends, worn every day</h1><p>Annette Classics is an Abuja eyewear store. We bring you sunglasses, clear and anti-bluelight frames, titanium pieces and a premium line, and we deliver them across Nigeria.</p></div></div>
      <div class="prose" style="margin-top:48px"><h2>What we do</h2><p>We pick frames in shapes that suit real faces: squares and rounds, soft ovals, cateyes, aviators and barely-there rimless styles. Each one comes in the colours that wear best.</p>
      <h2>Where to find us</h2><p>Our headquarters is in Abuja, FCT, and we hold pop-up events around the city with try-ons and offers. Order online any time, or talk to us on WhatsApp. We usually reply within about 10 minutes.</p>
      <p class="small" style="margin-top:24px">Placeholder story built from the store's public details. Swap in the founder's own words.</p></div></section>` };
  },

  faq() {
    const q = [
      ['How long does delivery take?', 'Orders within Abuja arrive the next day. Interstate delivery takes 3 to 7 business days after dispatch, and we dispatch the next day.'],
      ['Is delivery free?', `Yes, on orders of ${naira(freeAt)} and above. Your cart shows how close you are.`],
      ['Can I try frames on in person?', 'We hold pop-up events in Abuja with try-ons, discounts and freebies. Leave your email on the home page to hear about the next one.'],
      ['Do you have anti-bluelight glasses?', 'Yes. Our clear frame collections for men and women include anti-bluelight options. Ask on WhatsApp if you want help choosing.'],
      ['How do I order?', 'Add frames to your cart and check out, or send us a message on WhatsApp and we will help you place the order.'],
      ['Can I return my order?', 'See our return policy for what can be returned and how.']
    ];
    return { html: `<section class="wrap page-h">${crumb('<span>FAQs</span>')}<h1>Questions, answered</h1></section><section class="wrap two"><div><p class="small" style="font-size:16px;max-width:36ch">Can't find what you need? We usually reply on WhatsApp within about 10 minutes.</p><a class="btn btn-tang mag" style="margin-top:20px" href="https://wa.me/${wa}" target="_blank" rel="noopener">Chat with us</a></div>
      <div class="acc">${q.map(([h, a], i) => `<details ${i ? '' : 'open'}><summary>${h}<i></i></summary><div class="a">${a}${i === 5 ? ' <a class="link" href="#returns">Read the policy</a>' : ''}</div></details>`).join('')}</div></section>` };
  },

  returns() {
    return { html: `<section class="wrap page-h">${crumb('<span>Return policy</span>')}<h1>Return policy</h1></section><section class="wrap prose">
      <p class="small" style="margin-bottom:20px">Sample layout. The wording below is placeholder text; the live page keeps the store's current policy.</p>
      <h2>Before you return</h2><p>Contact us first on WhatsApp or by phone with your order details, so we can tell you what's possible and how to send the item back.</p>
      <h2>Condition of items</h2><p>Returned frames should be unworn, undamaged and in their original packaging.</p>
      <h2>Refunds and exchanges</h2><p>Once we receive and check the item, we'll confirm whether you get an exchange, store credit or a refund, and how long it will take.</p>
      <h2>Need help?</h2><p>Call ${phone} or <a class="link" href="#contact">contact us</a>.</p></section>` };
  },

  contact() {
    return { html: `<section class="wrap page-h">${crumb('<span>Contact</span>')}<h1>Talk to us</h1></section>
    <section class="wrap two"><div class="cbox"><div><h4>Visit us</h4><p>Abuja, FCT</p></div><div><h4>Call us</h4><p>${phone}</p></div><div><h4>WhatsApp</h4><p>Replies in about 10 minutes</p><a class="btn btn-tang mag" style="margin-top:14px" href="https://wa.me/${wa}" target="_blank" rel="noopener">${icon('wa')} Start a chat</a></div></div>
      <form class="form" id="cF" novalidate><h2 style="font-size:28px">Send a message</h2>
        ${[['Name', 'text', 'name', 'Your full name'], ['Phone number', 'tel', 'tel', '0801 234 5678'], ['Email address', 'email', 'email', 'you@example.com']].map(([l, t, a, ph]) => `<label>${l}<input type="${t}" autocomplete="${a}" placeholder="${ph}" required><span class="err"></span></label>`).join('')}
        <label>Message<textarea rows="5" required placeholder="Tell us which frame you're asking about"></textarea><span class="err"></span></label>
        <button class="btn btn-forest" style="justify-self:start">Send message ${icon('arrow', 'arrow')}</button><p class="note" id="cN"></p></form></section>`,
      after(root) {
        const f = $('#cF', root);
        f.onsubmit = e => {
          e.preventDefault(); let ok = true;
          $$('input,textarea', f).forEach(i => { const bad = !i.value.trim() || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value)); i.nextElementSibling.textContent = bad ? (i.type === 'email' && i.value ? 'Enter a valid email address.' : 'This field is required.') : ''; ok = ok && !bad });
          $('#cN').textContent = ok ? 'Prototype: messages are not sent yet. Reach the store on WhatsApp for now.' : '';
        };
        f.oninput = e => { const s = e.target.nextElementSibling; if (s?.classList.contains('err')) s.textContent = '' };
      } };
  },

  missing() {
    return { html: `<section class="wrap page-h"><div class="empty"><h3>We couldn't find that page</h3><p>It may have moved. Try the shop instead.</p><a class="btn btn-forest" href="#shop">Go to the shop</a></div></section>` };
  }
};

/* ---------------- router (09 slide direction) ---------------- */
const depth = n => n === 'home' ? 0 : n === 'product' ? 2 : 1;
let route = { name: '', depth: 0 };
function parse() {
  const h = decodeURIComponent(location.hash.slice(1)) || 'home';
  if (h.startsWith('p-')) return ['product', h.slice(2)];
  if (h.startsWith('c-')) return ['list', 'col', h.slice(2)];
  if (h === 'shop' || h === 'arrivals') return ['list', h];
  return [V[h] && !['list', 'product', 'missing'].includes(h) ? h : (h === 'view' ? null : 'missing')];
}
function render(name, ...args) {
  const out = name === 'list' ? V.list(...args) : V[name](...args);
  const main = $('#view'), dir = depth(name) >= route.depth ? 1 : -1;
  main.getAnimations().forEach(a => a.cancel());
  main.innerHTML = out.html; out.after?.(main);
  watch(main); magnets(main);
  if (!calm) main.animate([{ opacity: 0, transform: `translateX(${36 * dir}px)` }, { opacity: 1, transform: 'none' }], { duration: 520, easing: 'cubic-bezier(.22,1,.36,1)' });
  route = { name, depth: depth(name) };
  $$('[data-nav]').forEach(a => a.classList.toggle('on', a.dataset.nav === name || (name === 'list' && a.dataset.nav === 'shop')));
}
function onRoute() {
  const [name, ...args] = parse();
  if (!name) return;
  close(); dd(false);
  render(name, ...(name === 'list' && args[0] === 'col' ? ['col', args[1]] : args));
  scrollTo({ top: 0, behavior: 'instant' in document.documentElement.style ? 'instant' : 'auto' });
  const t = { home: 'Annette Classics', product: byId(args[0])?.name, list: args[0] === 'col' ? colOf(args[1])?.name : args[0] === 'arrivals' ? 'Just arrived' : 'Shop all' }[name] || { faq: 'FAQs', returns: 'Return policy', wishlist: 'Wishlist', account: 'Account', about: 'About', contact: 'Contact', missing: 'Not found' }[name];
  document.title = (t || 'Annette Classics') + (name === 'home' ? ' · Premium everyday eyewear' : ' · Annette Classics');
}
addEventListener('hashchange', onRoute);
renderCart(); setBadge($('#wishCount'), wish.size); magnets(document);
onRoute();
}
