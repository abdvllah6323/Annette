// Product names, prices and stock come from the live store (annetteclassics.com.ng, Dec 2026).
// Collection placement, colour options and photos are stand-ins for the pitch; the store's own
// product photography replaces the stock images in the live build.
// Every photo is from Unsplash (free under the Unsplash License). Credits live in PHOTOS below.

export const COLORS = {
  black: { name: 'Black', swatch: '#17181A' },
  tort: { name: 'Tortoise', swatch: '#6E4526' },
  brown: { name: 'Brown', swatch: '#6B4226' },
  grey: { name: 'Grey', swatch: '#7B8083' },
  clear: { name: 'Clear', swatch: '#E9E3D6' },
  gold: { name: 'Gold', swatch: '#C9A04A' },
  silver: { name: 'Silver', swatch: '#C4C8CA' },
  wine: { name: 'Wine', swatch: '#5E1F2A' },
  gun: { name: 'Gunmetal', swatch: '#4A4E52' }
}

// key: [unsplash photo id, alt text, photographer, focal point]
export const PHOTOS = {
  hero: ['1583147610149-78ac5cb5a303', 'Woman with curly hair wearing round black sunglasses', 'Justin Essah', '50% 30%'],
  'col-men-sunglasses': ['1589483232057-5362d8fbc3bf', 'Man in a leather jacket wearing black sunglasses', 'Siviwe Kapteyn', '50% 30%'],
  'col-women-sunglasses': ['1548918901-9b31223c5c3a', 'Woman wearing white cat-eye sunglasses', 'Oladimeji Odunsi', '50% 30%'],
  'col-women-clear': ['1614174669570-037a92241af8', 'Woman in a white shirt wearing black eyeglasses', 'Baptista Ime James', '50% 30%'],
  'col-men-clear': ['1614023342667-6f060e9d1e04', 'Man in a black shirt wearing black eyeglasses', 'Olawale Munna', '50% 30%'],
  'col-accessories': ['1632986636968-04958bfbbf3f', 'A pair of glasses in a case on a table', 'Robert Torres', '50% 50%'],
  'col-premium': ['1760446032400-506ec8963e6a', 'Tortoiseshell sunglasses resting on a stone pedestal', 'ZEELOOL Glasses', '50% 50%'],
  'col-titanium': ['1786341132630-f3884e4502b0', 'Silver round metal eyeglasses on a dark surface', 'Spencer Liao', '50% 50%'],
  'band-screen': ['1632986637807-3d1d3b644368', 'Glasses resting on a laptop keyboard', 'Robert Torres', '50% 50%'],
  'band-sun': ['1702384890820-f5801012f8ad', 'A man and a woman wearing white sunglasses', 'Osamudiamen Imasuen', '50% 35%'],
  popup: ['1789016862722-44d59fa0f80f', 'Sunglasses displayed on tiered glass shelves in a shop', 'Kelvin Zyteng', '50% 50%'],
  'about-store': ['1788347101825-f3a560ec1e2d', 'Rows of eyeglasses on lit shelves in an optical store', 'Sabhyata Sahu', '50% 50%'],
  'about-portrait': ['1745635190600-35ab4f1633b3', 'Woman in black eyeglasses resting her chin on her hand', 'kofa boyah', '50% 30%'],
  // products
  'p-premium-vegas-sunnies': ['1752127889780-6b13e679ba95', 'Tortoiseshell sunglasses with tinted lenses', 'Fashion Needles'],
  'p-dee-sunnies': ['1760446032732-c042b0d43580', 'Black cat-eye sunglasses on a textured surface', 'ZEELOOL Glasses'],
  'p-sleek-retro-frame': ['1772392123504-c941fcf613bf', 'Round metal eyeglasses hanging on a fence', 'Yuri Krupenin'],
  'p-khloe-frame': ['1769414017326-6ea5d70f7884', 'Black and clear eyeglasses', 'Vooglam Eyewear'],
  'p-nath-frame': ['1556306510-31ca015374b0', 'Black-framed eyeglasses', 'Claudio Schwarz'],
  'p-blake-frame': ['1591076482161-42ce6da69f67', 'Black eyeglasses on a wooden table', 'Angus Gray'],
  'p-smart-ai-glasses': ['1632986637855-59a5ef8cf9d3', 'Black sunglasses on a table', 'Robert Torres'],
  'p-kamani-frame': ['1574258495973-f010dfbb5371', 'Clear eyeglasses on a book', 'Sincerely Media'],
  'p-adrian-frame': ['1646084081219-1090f72a531c', 'Eyeglasses on a white surface', 'Bartosz Sujkowski'],
  'p-premium-durban-sunnies': ['1760446031507-ed534e0f9605', 'Tortoiseshell sunglasses with gold accents', 'ZEELOOL Glasses'],
  'p-minimalist-square-frame': ['1603578119639-798b8413d8d7', 'Black and brown framed eyeglasses', 'Oli Woodman'],
  'p-nuel-square-frame': ['1606357086272-eab87f3db598', 'Black eyeglasses on a white surface', 'Konsepta Studio'],
  'p-oval-cateye-frame': ['1760446032123-f66e0c7a005b', 'Black eyeglasses resting on wood', 'ZEELOOL Glasses'],
  'p-retro-metal-frame': ['1776392454319-00658fd3f30c', 'Round metal spectacles on white cloth', 'Haley Owens'],
  'p-dave-frame': ['1577400983943-874919eca6ce', 'Eyeglasses with black frames', 'Volodymyr Hryshchenko'],
  'p-matte-sleek-frame': ['1556540241-5e1be298dd70', 'Black framed eyeglasses', 'Libby Penner'],
  'p-wade-frame': ['1606357100116-f787c70ea04f', 'Black eyeglasses on a white surface', 'Konsepta Studio'],
  'p-rimless-cateye-sunnies': ['1780297358024-1ba15e725ae1', 'Cat-eye sunglasses on concrete', 'Marija Zaric'],
  'p-2-in-1-cateye-glasses': ['1766998197662-f277a542cfd0', 'Black cat-eye glasses with clip-on sun lenses', 'Vooglam Eyewear'],
  'p-transparent-kenny-frame': ['1701252374715-b5d8ab0b5f2c', 'Clear geometric eyeglass frames', 'Irene Kredenets'],
  'p-ray-rimless-glasses': ['1614715838608-dd527c46231d', 'Silver-framed eyeglasses on a white table', 'Jocelyn Morales'],
  'p-kam-frame': ['1725412001860-4428e645c178', 'Black eyeglass frames on a stand', 'GlassesShop'],
  'p-noah-frame': ['1516714819001-8ee7a13b71d7', 'Hand holding eyeglasses', 'Josh Calabrese'],
  'p-titanium-matte-square-frame': ['1616560787695-b94e54457037', 'Metal eyeglass frames on a black surface', 'verdian chua'],
  'p-sylvia-frame': ['1761896883591-0f3e5c9bfba7', 'Two pairs of glasses and a cup on fabric', 'Vooglam Eyewear'],
  'p-vintage-aviator-sunnies': ['1567473810954-507d59716c25', 'Gold-framed aviator sunglasses', 'Daniel Schludi']
}

export const img = (key, size = 800) => `images/${key}-${size}.webp`
export const photo = key => {
  const p = PHOTOS[key]
  return p ? { key, alt: p[1], credit: p[2], pos: p[3] || '50% 50%' } : null
}

export const COLS = [
  { id: 'men-sunglasses', name: 'Men sunglasses', short: 'Men sunnies' },
  { id: 'women-sunglasses', name: 'Women sunglasses', short: 'Women sunnies' },
  { id: 'women-clear', name: 'Women clear frame and anti-bluelight', short: 'Women frames' },
  { id: 'men-clear', name: 'Men clear frame and anti-bluelight', short: 'Men frames' },
  { id: 'accessories', name: 'Glasses accessories', short: 'Accessories' },
  { id: 'premium', name: 'Premium collection', short: 'Premium' },
  { id: 'titanium', name: 'Titanium collection', short: 'Titanium' }
]

// [name, price, collection, colours, sun, outOfStock, isNew]
const RAW = [
  ['Premium Vegas Sunnies', 26000, 'premium', ['tort', 'black'], 1, 0, 1],
  ['Dee Sunnies', 14500, 'women-sunglasses', ['black', 'wine', 'tort'], 1, 0, 1],
  ['Sleek Retro Frame', 15500, 'men-clear', ['gold', 'silver'], 0, 0, 1],
  ['Khloe Frame', 12000, 'women-clear', ['black', 'clear', 'wine'], 0, 0, 1],
  ['Nath Frame', 16000, 'men-clear', ['black', 'tort'], 0, 0, 1],
  ['Blake Frame', 13000, 'men-clear', ['black', 'grey'], 0, 0, 1],
  ['Smart AI Glasses', 138500, 'premium', ['black'], 1, 0, 1],
  ['Kamani Frame', 12500, 'women-clear', ['clear', 'brown'], 0, 0, 1],
  ['Adrian Frame', 17500, 'men-clear', ['black', 'gun'], 0, 0, 0],
  ['Premium Durban Sunnies', 30000, 'premium', ['tort', 'black'], 1, 1, 0],
  ['Minimalist Square Frame', 13000, 'men-clear', ['brown', 'grey', 'clear'], 0, 0, 0],
  ['Nuel Square Frame', 11000, 'men-clear', ['black', 'clear'], 0, 0, 0],
  ['Oval Cateye Frame', 12000, 'women-clear', ['black', 'tort'], 0, 0, 0],
  ['Retro Metal Frame', 17000, 'men-clear', ['silver', 'gold'], 0, 0, 0],
  ['Dave Frame', 13000, 'men-clear', ['black', 'tort'], 0, 0, 0],
  ['Matte Sleek Frame', 11500, 'men-clear', ['black', 'grey'], 0, 0, 0],
  ['Wade Frame', 13000, 'men-clear', ['black', 'tort'], 0, 0, 0],
  ['Rimless Cateye Sunnies', 12000, 'women-sunglasses', ['black', 'gold'], 1, 0, 0],
  ['2 in 1 Cateye Glasses', 17000, 'women-clear', ['black', 'wine'], 0, 0, 0],
  ['Transparent Kenny Frame', 13000, 'women-clear', ['clear'], 0, 1, 0],
  ['Ray Rimless Glasses', 12000, 'men-clear', ['silver', 'gold'], 0, 0, 0],
  ['Kam Frame', 12000, 'women-clear', ['black', 'clear'], 0, 0, 0],
  ['Noah Frame', 11500, 'men-clear', ['black', 'tort'], 0, 0, 0],
  ['Titanium Matte Square Frame', 19500, 'titanium', ['silver', 'gun'], 0, 0, 0],
  ['Sylvia Frame', 14500, 'women-clear', ['tort', 'clear'], 0, 0, 0],
  ['Vintage Aviator Sunnies', 10000, 'men-sunglasses', ['gold', 'gun'], 1, 0, 0]
]
const SOLD = [9, 14, 3, 11, 6, 8, 1, 5, 4, 12, 15, 7, 10, 2, 6, 9, 5, 8, 3, 4, 7, 6, 5, 2, 4, 13] // sample ranking for "Top selling"
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

export const PRODUCTS = RAW.map(([name, price, col, colors, sun, out, isNew], i) => ({
  id: slug(name), name, price, col, colors, sun: !!sun, out: !!out, isNew: !!isNew, order: i, sold: SOLD[i]
}))

export const byId = id => PRODUCTS.find(p => p.id === id)
export const colOf = id => COLS.find(c => c.id === id)
export const colCount = id => PRODUCTS.filter(p => p.col === id).length
export const naira = n => '₦' + Math.round(n).toLocaleString('en-NG')
export const STORE = { phone: '+234 815 830 9981', wa: '2348158309981', freeAt: 100000 }
