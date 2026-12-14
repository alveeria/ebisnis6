"""Buat PDF 16:9 untuk dibagikan: tiap slide dipotret pada keadaan akhir (mode ?export).

Jalankan: python tools/make_pdf.py [nama-file.pdf]
Butuh playwright (memakai Chrome terpasang, headless) dan pymupdf.
"""
import sys
from pathlib import Path

import pymupdf
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / (sys.argv[1] if len(sys.argv) > 1 else "Chapter-12-Implementasi-Optimalisasi-Layanan-Bisnis-Digital.pdf")
W, H = 960, 540  # ukuran halaman dalam point (16:9)

with sync_playwright() as p:
    browser = p.chromium.launch(channel="chrome", headless=True)
    page = browser.new_page(viewport={"width": 1600, "height": 900}, device_scale_factor=1.5)
    page.goto((ROOT / "index.html").as_uri() + "?export")
    page.wait_for_function("document.querySelector('.slide.active') !== null")
    page.evaluate("document.fonts.ready")
    page.wait_for_function("document.fonts.check(\"16px 'Jersey 25'\") && document.fonts.check(\"12px 'Silkscreen'\")")
    total = page.evaluate("SLIDES.length")
    titles = page.evaluate("SLIDES.map(s => s.short)")
    doc = pymupdf.open()
    for n in range(1, total + 1):
        page.evaluate(f"location.hash = '{n}'")
        page.wait_for_function(f"document.querySelector('.slide.active').dataset.i === '{n - 1}'")
        page.evaluate("Promise.all([...document.images].map(i => i.decode().catch(() => {})))")
        page.evaluate("document.fonts.ready")
        page.wait_for_timeout(420)  # beri waktu background & XP bar
        # PNG lossless agar font pixel & sprite tetap tajam tanpa artefak kompresi JPEG
        shot = page.screenshot(type="png")
        doc.new_page(width=W, height=H).insert_image(pymupdf.Rect(0, 0, W, H), stream=shot)
    browser.close()

doc.set_toc([[1, f"{i + 1:02d}. {t}", i + 1] for i, t in enumerate(titles)])
doc.set_metadata({"title": "Chapter 12: Implementasi dan Optimalisasi Layanan Bisnis Digital", "subject": "Strategi E-Bisnis"})
doc.save(OUT, deflate=True, garbage=4)
print(f"{OUT.name}: {len(doc)} halaman, {OUT.stat().st_size / 1e6:.1f} MB")
