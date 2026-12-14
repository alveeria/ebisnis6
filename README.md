# Presentasi Bab 12 — tema Startup Panic

Buka `index.html` di Chrome/Edge (klik dua kali). Semua gambar, font, dan GSAP tersimpan lokal, jadi bisa dipakai tanpa internet.

**PDF untuk dibagikan:** `Chapter-12-Implementasi-Optimalisasi-Layanan-Bisnis-Digital.pdf`. Buat ulang setelah mengubah isi: `python tools/make_pdf.py` (butuh playwright dan pymupdf).

Animasi memakai GSAP (`js/vendor/gsap.min.js`). `index.html?export` menampilkan keadaan akhir tanpa animasi dan tombol.

## Kontrol
| Tombol | Fungsi |
|---|---|
| → / Space / PageDown | slide berikutnya (clicker presentasi juga jalan) |
| ← / PageUp | slide sebelumnya |
| Home / End | slide pertama / terakhir |
| S | Stage Select |
| F | fullscreen |

Di slide 5, 8, 17, 18, dan 20 kartu atau baris bisa diklik. Di slide 20, klik baris kombinasi untuk menyorot Maxybox pada gambar asli.

## Mengubah nama kelompok
Edit blok `GROUP` di bagian atas `js/slides.js` (dipakai slide 1 dan 22).

## Struktur
- `assets/raw` sumber unduhan, `assets/cutouts` PNG transparan, `assets/bg` 4 ruangan, `assets/book` Gambar 12.15
- `tools/make_cutouts.py` (butuh rembg, Pillow, numpy, scipy), `tools/make_props_bg.py`, `tools/qa.py` (butuh playwright)

## Catatan sumber
- Angka dan struktur diagram mengikuti PPTX materi Bab 12. Tabel 12.1 berisi 10 jenis pengujian dan Gambar 12.8 berisi 12 hambatan.
- Bar BIAYA/CEPAT/FLEKSIBEL (slide 5) dan SPEED/COST/PANIC RISK (slide 8) adalah ilustrasi relatif, bukan data buku.
- XP, valuation, dan stat "MAX" hanya elemen permainan.
- Aset Startup Panic milik Algorocks / tinyBuild (Steam, situs resmi, dan galeri media GOG/GameGrin/GameCraves/wallpaper). Ikon piala, koin, bug, panik, lampu, boost, tanya, globe, dan amplop digambar sendiri lewat kode.

## Font
Teks bacaan: Atkinson Hyperlegible (mudah dibaca). Judul besar, HUD, tombol, dan badge: Press Start 2P (pixel).
