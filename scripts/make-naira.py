# Builds tiny one-glyph fonts with a Naira sign (U+20A6) made from each font's own "N"
# plus two crossbars, because Bodoni Moda and Jost don't include the glyph.
# They're loaded under the same family names with unicode-range, so ₦ matches the text.
from fontTools.ttLib import TTFont
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.areaPen import AreaPen
import sys

def build(src, out, family, bar):
    t = TTFont(src); gs = t.getGlyphSet(); upm = t['head'].unitsPerEm
    n = t.getBestCmap()[ord('N')]; adv, lsb = t['hmtx'][n]
    bp = BoundsPen(gs); gs[n].draw(bp); x0, _, x1, _ = bp.bounds
    cap = t['OS/2'].sCapHeight
    ap = AreaPen(gs); gs[n].draw(ap); cw = ap.value < 0  # match the N's contour direction so the shapes merge
    pen = TTGlyphPen(gs); gs[n].draw(pen)
    th = cap * bar; ext = (x1 - x0) * 0.07
    for yc in (cap * 0.40, cap * 0.61):  # two crossbars, clockwise so they merge with the N
        a, b = round(yc - th / 2), round(yc + th / 2)
        l, r = round(x0 - ext), round(x1 + ext)
        pts = [(l, a), (l, b), (r, b), (r, a)] if cw else [(l, a), (r, a), (r, b), (l, b)]
        pen.moveTo(pts[0]); [pen.lineTo(q) for q in pts[1:]]; pen.closePath()
    g = pen.glyph()
    nd = TTGlyphPen(None).glyph()
    fb = FontBuilder(upm, isTTF=True)
    fb.setupGlyphOrder(['.notdef', 'naira'])
    fb.setupCharacterMap({0x20A6: 'naira'})
    fb.setupGlyf({'.notdef': nd, 'naira': g})
    fb.setupHorizontalMetrics({'.notdef': (adv, 0), 'naira': (round(adv + ext * 1.2), lsb)})
    hh = t['hhea']; fb.setupHorizontalHeader(ascent=hh.ascent, descent=hh.descent)
    fb.setupNameTable({'familyName': family + ' Naira', 'styleName': 'Regular'})
    fb.setupOS2(sTypoAscender=t['OS/2'].sTypoAscender, sTypoDescender=t['OS/2'].sTypoDescender, usWinAscent=t['OS/2'].usWinAscent, usWinDescent=t['OS/2'].usWinDescent, sCapHeight=cap)
    fb.setupPost()
    fb.font.flavor = 'woff2'; fb.save(out)
    print(out)

F = 'node_modules/@fontsource/'
build(F + 'bodoni-moda/files/bodoni-moda-latin-500-normal.woff2', 'public/fonts/naira-bodoni-500.woff2', 'Bodoni Moda', 0.05)
build(F + 'bodoni-moda/files/bodoni-moda-latin-500-italic.woff2', 'public/fonts/naira-bodoni-500i.woff2', 'Bodoni Moda', 0.05)
for w, bar in ((400, 0.075), (500, 0.088), (600, 0.1)):
    build(F + f'jost/files/jost-latin-{w}-normal.woff2', f'public/fonts/naira-jost-{w}.woff2', 'Jost', bar)
