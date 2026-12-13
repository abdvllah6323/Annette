// Downloads every photo in src/data.js from Unsplash into public/images as optimised WebP
// at two widths (600 and 1200). Uses curl so it respects HTTPS_PROXY.
// Run: node scripts/fetch-images.mjs
import { PHOTOS } from '../src/data.js'
import { execFileSync } from 'node:child_process'
import { existsSync, statSync } from 'node:fs'
const out = new URL('../public/images/', import.meta.url).pathname
let ok = 0, bad = []
for (const [key, [id]] of Object.entries(PHOTOS)) {
  for (const w of [600, 1200]) {
    const file = `${out}${key}-${w}.webp`
    if (existsSync(file) && statSync(file).size > 2000) { ok++; continue }
    const url = `https://images.unsplash.com/photo-${id}?w=${w}&q=${w > 600 ? 68 : 72}&fm=webp&fit=max`
    try { execFileSync('curl', ['-fsSL', '--retry', '2', '-o', file, url]); ok++ }
    catch { bad.push(`${key}-${w}`) }
  }
}
console.log(`downloaded ${ok}, failed ${bad.length}`, bad.join(' '))
