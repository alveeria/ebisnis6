"""QA otomatis: screenshot 22 slide + cek gambar rusak, error konsol, overflow, dan teks bertumpuk.

Memakai Chrome headless terpisah (tidak menyentuh profil/tab pengguna).
Jalankan: python tools/qa.py <folder-screenshot> [nomor slide ...]
"""
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

sys.stdout.reconfigure(encoding="utf-8")
ROOT = Path(__file__).resolve().parents[1]
OUT = Path(sys.argv[1])
OUT.mkdir(parents=True, exist_ok=True)

AUDIT = r"""
() => {
  const slide = document.querySelector('.slide.active'), out = [];
  const stage = document.querySelector('#stage').getBoundingClientRect();
  const deck = document.querySelector('#deck').getBoundingClientRect();
  const dockTop = document.querySelector('#dock').getBoundingClientRect().top;
  const name = e => e.tagName.toLowerCase() + '.' + [...e.classList].join('.');
  const hit = (a, b, t = 2) => Math.min(a.right, b.right) - Math.max(a.left, b.left) > t && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > t;
  // 1) kotak yang isinya meluap
  slide.querySelectorAll('.prose,.hw-body,.item,.quad,.tier,.floors>div,.hunt>div,.dash>div,.fn,.rn,.cover-card,.credits,.team-card,.team-grid,.member-box,.col,.grid,.s-head,.funnel>div,.members span,.pyr b').forEach(e => {
    const dy = e.scrollHeight - e.clientHeight, dx = e.scrollWidth - e.clientWidth;
    if (dy > 3 || dx > 3) out.push(`OVERFLOW ${name(e)} dy=${dy} dx=${dx} "${e.textContent.trim().slice(0, 40)}"`);
  });
  // 2) kumpulkan kotak teks
  const texts = [], walk = document.createTreeWalker(slide, NodeFilter.SHOW_TEXT);
  for (let n; (n = walk.nextNode());) {
    if (!n.textContent.trim() || n.parentElement.closest('svg')) continue;
    const r = document.createRange(); r.selectNodeContents(n);
    for (const b of r.getClientRects()) if (b.width > 1) texts.push({ b, el: n.parentElement, s: n.textContent.trim().slice(0, 30) });
  }
  for (const t of texts) {
    if (t.b.bottom > dockTop + 2 || t.b.right > stage.right + 1 || t.b.left < stage.left - 1 || t.b.top < deck.top - 8) out.push(`OUTSIDE "${t.s}" bottom=${Math.round(t.b.bottom)} right=${Math.round(t.b.right)}`);
    const box = t.el.closest('.panel,.fn,.rn,.chain>div,.hunt>div,.dash>div,.floors>div,.tier,.funnel>div');
    if (box) { const p = box.getBoundingClientRect(); if (t.b.bottom > p.bottom + 3 || t.b.right > p.right + 3 || t.b.left < p.left - 3 || t.b.top < p.top - 12) out.push(`CLIP "${t.s}" keluar dari ${name(box)}`); }
  }
  // 3) teks vs teks (induk berbeda)
  for (let i = 0; i < texts.length; i++) for (let j = i + 1; j < texts.length; j++) {
    const a = texts[i], b = texts[j];
    if (a.el !== b.el && !a.el.contains(b.el) && !b.el.contains(a.el) && hit(a.b, b.b, 4)) out.push(`TEXT-TEXT "${a.s}" x "${b.s}"`);
  }
  // 4) sprite (gambar + balon) vs teks, dan sprite vs sprite
  const sprites = [...slide.querySelectorAll('.spr')].filter(e => getComputedStyle(e).display !== 'none');
  for (const s of sprites) for (const part of s.querySelectorAll(':scope>img,:scope>figcaption')) {
    const r = part.getBoundingClientRect();
    if (r.bottom > dockTop + 4 || r.right > stage.right + 1) out.push(`SPRITE-OUT ${part.getAttribute('src') || 'bubble'} bottom=${Math.round(r.bottom)}`);
    const seen = new Set();
    for (const t of texts) if (!s.contains(t.el) && hit(r, t.b, 3) && !seen.has(t.s)) { seen.add(t.s); out.push(`SPRITE-TEXT ${(part.getAttribute('src') || 'bubble:' + part.textContent).split('/').pop()} menutupi "${t.s}"`); }
  }
  const data = [...slide.querySelectorAll('.bt,.pips,.tbl,.hunt>div,.dash>div,.fn,.rn,.floors>div,.tier,.funnel>div,.formula>div,.goals,.debuffs,.pyr b,.chain>div,.locale,.debuff,.br-view')];
  for (const s of sprites) for (const part of s.querySelectorAll(':scope>img,:scope>figcaption')) {
    const r = part.getBoundingClientRect(), d = data.find(e => hit(r, e.getBoundingClientRect(), 6));
    if (d) out.push(`SPRITE-DATA ${(part.getAttribute('src') || 'bubble:' + part.textContent).split('/').pop()} menimpa ${name(d)}`);
  }
  document.querySelectorAll('img').forEach(i => { if (!i.complete || !i.naturalWidth) out.push('BROKEN ' + i.src); });
  return out;
}
"""

with sync_playwright() as p:
    browser = p.chromium.launch(channel="chrome", headless=True)
    page = browser.new_page(viewport={"width": 1600, "height": 900})
    errors, external = [], []
    page.on("console", lambda m: m.type in ("error", "warning") and errors.append(m.text))
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("requestfailed", lambda r: errors.append("request gagal " + r.url))
    page.on("request", lambda r: r.url.startswith("http") and external.append(r.url))
    page.goto((ROOT / "index.html").as_uri())
    page.wait_for_timeout(1500)
    wanted = [int(a) for a in sys.argv[2:]] or range(1, page.evaluate("SLIDES.length") + 1)
    total = 0
    for n in wanted:
        page.evaluate(f"location.hash = '{n}'")
        page.wait_for_timeout(4600)
        found = page.evaluate(AUDIT)
        page.screenshot(path=OUT / f"s{n:02d}.png")
        total += len(found)
        print(f"--- slide {n:02d}: {len(found)} temuan")
        for f in found[:14]:
            print("   ", f)
    bg = page.evaluate("""async () => { const u=[...document.querySelectorAll('.bg-layer')].map(e=>e.style.backgroundImage.slice(5,-2));
      return Promise.all(u.map(x=>new Promise(r=>{const i=new Image();i.onload=()=>r(true);i.onerror=()=>r(x);i.src=x}))) }""")
    fonts = page.evaluate("[document.fonts.check(\"12px 'Press Start 2P'\"), document.fonts.check(\"12px 'Silkscreen'\"), document.fonts.check(\"16px 'Jersey 25'\"), [...new Set([...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family))]]")
    print("background:", bg, "\nfont:", fonts, "\nerror konsol:", errors, "\nrequest eksternal:", external, "\ntotal temuan:", total)
    browser.close()  # hanya browser headless milik skrip ini
