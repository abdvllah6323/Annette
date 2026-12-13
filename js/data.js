// Product names, prices and stock come from the live store (annetteclassics.com.ng, Dec 2026).
// Collection placement, frame shapes and colour options are best guesses for the prototype,
// except Minimalist Square Frame, whose colours (Brown, Grey, Clear) are from the live store.
window.AC = (() => {
  const C = {
    black: { name: 'Black', frame: '#17181A', swatch: '#17181A' },
    tort: { name: 'Tortoise', frame: '#5B3720', swatch: '#6E4526', tort: true },
    brown: { name: 'Brown', frame: '#6B4226', swatch: '#6B4226' },
    grey: { name: 'Grey', frame: '#7B8083', swatch: '#7B8083' },
    clear: { name: 'Clear', frame: '#CFC6B5', swatch: '#E9E3D6', clear: true },
    gold: { name: 'Gold', frame: '#B48C3C', swatch: '#C9A04A', metal: true },
    silver: { name: 'Silver', frame: '#9EA3A6', swatch: '#C4C8CA', metal: true },
    green: { name: 'Bottle green', frame: '#1F4A3B', swatch: '#1F4A3B' },
    wine: { name: 'Wine', frame: '#5E1F2A', swatch: '#5E1F2A' },
    gun: { name: 'Gunmetal', frame: '#4A4E52', swatch: '#4A4E52', metal: true }
  };
  const cols = [
    { id: 'men-sunglasses', name: 'Men sunglasses', short: 'Men sunnies', sun: true },
    { id: 'women-sunglasses', name: 'Women sunglasses', short: 'Women sunnies', sun: true },
    { id: 'women-clear', name: 'Women clear frame and anti-bluelight', short: 'Women frames' },
    { id: 'men-clear', name: 'Men clear frame and anti-bluelight', short: 'Men frames' },
    { id: 'accessories', name: 'Glasses accessories', short: 'Accessories' },
    { id: 'premium', name: 'Premium collection', short: 'Premium', sun: true },
    { id: 'titanium', name: 'Titanium collection', short: 'Titanium' }
  ];
  // [name, price, collection, shape, colours, sun, outOfStock, isNew]
  const raw = [
    ['Premium Vegas Sunnies', 26000, 'premium', 'bold', ['black', 'tort'], 1, 0, 1],
    ['Dee Sunnies', 14500, 'women-sunglasses', 'cateye', ['black', 'wine', 'tort'], 1, 0, 1],
    ['Sleek Retro Frame', 15500, 'men-clear', 'round', ['gold', 'silver'], 0, 0, 1],
    ['Khloe Frame', 12000, 'women-clear', 'cateye', ['clear', 'black', 'wine'], 0, 0, 1],
    ['Nath Frame', 16000, 'men-clear', 'square', ['black', 'tort'], 0, 0, 1],
    ['Blake Frame', 13000, 'men-clear', 'rect', ['black', 'grey'], 0, 0, 1],
    ['Smart AI Glasses', 138500, 'premium', 'rect', ['black'], 1, 0, 1],
    ['Kamani Frame', 12500, 'women-clear', 'oval', ['clear', 'brown'], 0, 0, 1],
    ['Adrian Frame', 17500, 'men-clear', 'aviator', ['gold', 'gun'], 0, 0, 0],
    ['Premium Durban Sunnies', 30000, 'premium', 'bold', ['tort', 'black'], 1, 1, 0],
    ['Minimalist Square Frame', 13000, 'men-clear', 'square', ['brown', 'grey', 'clear'], 0, 0, 0],
    ['Nuel Square Frame', 11000, 'men-clear', 'square', ['black', 'clear'], 0, 0, 0],
    ['Oval Cateye Frame', 12000, 'women-clear', 'cateye', ['clear', 'tort'], 0, 0, 0],
    ['Retro Metal Frame', 17000, 'men-clear', 'round', ['gold', 'gun'], 0, 0, 0],
    ['Dave Frame', 13000, 'men-clear', 'rect', ['black', 'tort'], 0, 0, 0],
    ['Matte Sleek Frame', 11500, 'men-clear', 'rect', ['black', 'grey'], 0, 0, 0],
    ['Wade Frame', 13000, 'men-clear', 'square', ['tort', 'black'], 0, 0, 0],
    ['Rimless Cateye Sunnies', 12000, 'women-sunglasses', 'rimcat', ['gold', 'silver'], 1, 0, 0],
    ['2 in 1 Cateye Glasses', 17000, 'women-clear', 'cateye', ['black', 'wine'], 0, 0, 0],
    ['Transparent Kenny Frame', 13000, 'women-clear', 'square', ['clear'], 0, 1, 0],
    ['Ray Rimless Glasses', 12000, 'men-clear', 'rimless', ['gold', 'silver'], 0, 0, 0],
    ['Kam Frame', 12000, 'women-clear', 'round', ['clear', 'black'], 0, 0, 0],
    ['Noah Frame', 11500, 'men-clear', 'round', ['tort', 'black'], 0, 0, 0],
    ['Titanium Matte Square Frame', 19500, 'titanium', 'square', ['gun', 'silver'], 0, 0, 0],
    ['Sylvia Frame', 14500, 'women-clear', 'oval', ['wine', 'clear'], 0, 0, 0],
    ['Vintage Aviator Sunnies', 10000, 'men-sunglasses', 'aviator', ['gold', 'gun'], 1, 0, 0]
  ];
  const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const products = raw.map(([name, price, col, shape, colors, sun, out, isNew], i) => ({
    id: slug(name), name, price, col, shape, colors, sun: !!sun, out: !!out, isNew: !!isNew, order: i,
    sold: [9, 14, 3, 11, 6, 8, 1, 5, 4, 12, 15, 7, 10, 2, 6, 9, 5, 8, 3, 4, 7, 6, 5, 2, 4, 13][i] // sample ranking for "Top selling"
  }));
  return { C, cols, products, phone: '+234 815 830 9981', wa: '2348158309981', freeAt: 100000 };
})();
