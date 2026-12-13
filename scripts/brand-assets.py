# Generates the favicon, app icons, web manifest and 1200x630 share image for each palette
# into public/brand/<palette>/. Needs cairosvg and Playwright (Chromium).
import asyncio, json, os, sys
import cairosvg
from playwright.async_api import async_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CHROME = os.environ.get('CHROME_PATH')
P = {
    'forest': {'bg': '#0F3B2E', 'fg': '#F3EDE3', 'dot': '#FF6B2C', 'paper': '#FBF8F3'},
    'cream': {'bg': '#141211', 'fg': '#F5EEE2', 'dot': '#B84A12', 'paper': '#F5EEE2'},
}
MARK = '<path d="M5.4 1.2 L6.8 1.2 L20.3 37.1 L10.8 37.1 L5.6 23.2 L1 12.6 Z"/><path d="M0.8 28.7 H7.1 L3.9 31.3 Z"/><path d="M30.2 1 C21.6 5 16.9 11.6 16.9 19.3 C16.9 27.2 21.6 33.6 30.2 37.9 C27.5 31.6 26.7 25.4 26.7 19.3 C26.7 13 27.6 7 30.2 1 Z"/>'

async def og(page, name):
    await page.goto(f'file://{ROOT}/scripts/og.html#{name}'); await page.wait_for_timeout(700)
    await page.evaluate('document.fonts.ready')
    await page.screenshot(path=f'{ROOT}/public/brand/{name}/og-image.jpg', type='jpeg', quality=86)

async def main():
    for name, c in P.items():
        d = f'{ROOT}/public/brand/{name}'; os.makedirs(d, exist_ok=True)
        mark = f'<g fill="{c["fg"]}">{MARK}</g><circle cx="39.8" cy="5.3" r="4.1" fill="{c["dot"]}"/>'
        open(f'{d}/favicon.svg', 'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-5 -6 55 51"><rect x="-5" y="-6" width="55" height="51" rx="14" fill="{c["bg"]}"/>{mark}</svg>')
        sq = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-22.5 -25.5 90 90"><rect x="-22.5" y="-25.5" width="90" height="90" fill="{c["bg"]}"/>{mark}</svg>'
        for f, s in (('apple-touch-icon.png', 180), ('icon-192.png', 192), ('icon-512.png', 512)):
            cairosvg.svg2png(bytestring=sq.encode(), write_to=f'{d}/{f}', output_width=s, output_height=s)
        json.dump({'name': 'Annette Classics', 'short_name': 'Annette Classics', 'description': 'Bringing you classic trends... Premium everyday eyewear from Abuja.',
                   'start_url': '../../', 'display': 'standalone', 'background_color': c['paper'], 'theme_color': c['bg'],
                   'icons': [{'src': 'icon-192.png', 'sizes': '192x192', 'type': 'image/png', 'purpose': 'any maskable'},
                             {'src': 'icon-512.png', 'sizes': '512x512', 'type': 'image/png', 'purpose': 'any maskable'}]},
                  open(f'{d}/site.webmanifest', 'w'), indent=2)
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path=CHROME, args=['--allow-file-access-from-files'])
        page = await (await b.new_context(viewport={'width': 1200, 'height': 630})).new_page()
        for name in P: await og(page, name)
        await b.close()
    print('brand assets written')

asyncio.run(main())
