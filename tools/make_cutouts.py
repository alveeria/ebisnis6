"""Pipeline cutout pixel-art: rembg / color-key flood fill -> hard alpha -> de-fringe -> auto-crop.

Jalankan:  python tools/make_cutouts.py            (semua)
           python tools/make_cutouts.py ceo rival  (sebagian)
Sumber di assets/raw/, hasil di assets/cutouts/.
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

ROOT = Path(__file__).resolve().parents[1]
RAW = ROOT / "assets" / "raw"
OUT = ROOT / "assets" / "cutouts"
ALPHA_CUT = 135

# nama: (file, kotak crop, metode, opsi)
JOBS = {
    "logo":          ("steam_logo_2x.png", None, "alpha", {}),
    "founders":      ("gog_founders_nologo.jpg", (480, 0, 1062, 490), "poly", {"grow": 6, "snap_outline": 18, "erase_color": [((0, 0, 582, 200), (88, 172, 250), 42)], "pts": [(124, 0), (247.5, 0), (240, 15), (215, 60), (210, 105), (200, 109), (192.5, 125), (200, 130), (210, 122.5), (235, 112.5), (265, 112.5), (275, 102.5), (292.5, 100), (295, 120), (300, 125), (305, 107.5), (320, 100), (330, 85), (345, 77.5), (347.5, 67.5), (339, 62.5), (341, 54), (355, 53), (368.5, 62.5), (366, 75), (371, 80), (395, 84), (421, 97.5), (438.5, 122.5), (438.5, 142.5), (432, 150), (436, 172.5), (426, 182.5), (421, 200), (413.5, 220), (408.5, 230), (418.5, 245), (426, 265), (441, 286), (451, 294), (466, 320), (473.5, 322.5), (483.5, 305), (496, 285), (482, 291), (446, 257.5), (447, 249), (486.5, 173), (496, 171.5), (501, 177.5), (513.5, 171.5), (551.5, 192.5), (551.5, 200), (544, 202.5), (556, 215), (554, 223.5), (536, 245), (539, 250), (534, 280), (524, 305), (516, 315), (511, 345), (503.5, 361), (481, 383.5), (452.5, 391), (437.5, 386), (441, 415), (446, 440), (443.5, 490), (100, 490), (100, 427.5), (79, 431), (66.5, 426), (66.5, 407.5), (81.5, 389), (91.5, 370), (99, 350), (106.5, 325), (111.5, 280), (109, 235), (101.5, 195), (104, 184), (94, 170), (96.5, 157.5), (101.5, 141.5), (113, 139), (115, 115), (124, 92.5), (136.5, 75), (133, 60), (121.5, 35), (124, 15)]}),
    "team-trio":     ("wallpaper_team.gif", (30, 100, 1086, 945), "rembg", {"peel_white": 222, "erase": [(0, 395, 82, 442)], "erase_color": [((385, 115, 470, 196), (225, 150, 235), 48), ((312, 735, 398, 845), (200, 192, 250), 34), ((1000, 775, 1056, 845), (250, 190, 60), 70), ((676, 755, 724, 845), (210, 242, 255), 48), ((676, 755, 724, 845), (232, 190, 250), 34)]}),
    "ceo":           ("steam_ss10.jpg", (1415, 640, 1865, 1080), "rembg", {}),
    "founder-f":     ("gamecraves_founder_f.png", (780, 340, 985, 566), "rembg", {"erase_color": [((0, 0, 80, 95), (135, 132, 148), 40)], "bright": 1.18}),
    "rival":         ("steam_ss10.jpg", (25, 655, 455, 1080), "rembg", {}),
    "advisor-clip":  ("steam_ss03.jpg", (105, 628, 350, 888), "flood", {"tol": 20, "extra": [(255, 255, 255), (150, 150, 150)], "erase": [(0, 0, 250, 5)]}),
    "manager":       ("steam_ss05.jpg", (661, 183, 804, 328), "flood", {"tol": 14}),
    "qa":            ("steam_ss05.jpg", (172, 268, 269, 366), "flood", {"tol": 14}),
    "marketer":      ("steam_ss05.jpg", (174, 405, 269, 501), "flood", {"tol": 14}),
    "developer":     ("steam_ss08.jpg", (503, 190, 640, 288), "flood", {"tol": 14}),
    "hacker":        ("steam_ss04.jpg", (737, 375, 893, 580), "green", {}),
    "pc-green":      ("steam_ss06.jpg", (755, 470, 888, 595), "flood", {"tol": 10}),
    "pc-red":        ("steam_ss06.jpg", (752, 735, 900, 832), "flood", {"tol": 10}),
    "pc-white":      ("steam_ss06.jpg", (345, 712, 470, 840), "flood", {"tol": 10}),
    "whiteboard":    ("steam_ss06.jpg", (368, 225, 450, 345), "flood", {"tol": 10}),
    "fishtank":      ("steam_ss06.jpg", (362, 475, 456, 590), "flood", {"tol": 10}),
    "bubble-happy":  ("steam_ss03.jpg", (838, 335, 930, 418), "poly", {"pts": [(4, 2), (87, 2), (89, 70), (52, 71), (38, 82), (38, 71), (3, 70)]}),
    "server-rack":   ("gg_office3.jpg", (1008, 305, 1138, 475), "poly", {"pts": [(5, 34), (47, 11), (77, 24), (77, 34), (101, 33), (101, 40), (126, 38), (127, 46), (102, 62), (102, 152), (80, 158), (5, 118)]}),
}

_sessions = {}


def rembg_mask(img, model="isnet-anime"):
    from rembg import new_session, remove
    if model not in _sessions:
        _sessions[model] = new_session(model)
    return np.array(remove(img.convert("RGB"), session=_sessions[model], only_mask=True))


def flood_alpha(rgb, tol=14, extra=()):
    """Hapus warna latar yang tersambung ke tepi gambar (outline gelap menghentikan flood)."""
    h, w, _ = rgb.shape
    border = np.concatenate([rgb[0], rgb[-1], rgb[:, 0], rgb[:, -1]])
    quant, counts = np.unique(border // 8, axis=0, return_counts=True)
    colors = [q * 8 + 4 for q, c in zip(quant, counts) if c > len(border) * 0.12]
    colors += [np.array(c) for c in extra]
    like = np.zeros((h, w), bool)
    for c in colors:
        like |= np.abs(rgb.astype(int) - np.array(c, int)).max(axis=2) <= tol
    lab, _ = ndimage.label(like)
    edge = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    return np.where(np.isin(lab, list(edge)), 0, 255).astype(np.uint8)


def defringe(rgba, passes=2):
    """Buang piksel tepi yang terang & pucat (sisa halo putih)."""
    a = rgba[..., 3]
    for _ in range(passes):
        solid = a > 0
        edge = solid & ~ndimage.binary_erosion(solid, border_value=1)
        rgb = rgba[..., :3].astype(int)
        pale = (rgb.min(axis=2) > 205) & ((rgb.max(axis=2) - rgb.min(axis=2)) < 28)
        a[edge & pale] = 0
    return rgba


def drop_specks(rgba, min_ratio=0.006):
    lab, n = ndimage.label(rgba[..., 3] > 0, structure=np.ones((3, 3)))
    if n:
        sizes = ndimage.sum(np.ones_like(lab), lab, range(1, n + 1))
        keep = [i + 1 for i, s in enumerate(sizes) if s >= sizes.max() * min_ratio]
        rgba[..., 3][~np.isin(lab, keep)] = 0
    return rgba


def process(name):
    src, box, method, opt = JOBS[name]
    img = Image.open(RAW / src).convert("RGBA")
    if box:
        img = img.crop(box)
    rgba = np.array(img)
    if method == "rembg":
        alpha = rembg_mask(img, opt.get("model", "isnet-anime"))
    elif method == "flood":
        alpha = flood_alpha(rgba[..., :3], opt.get("tol", 14), opt.get("extra", ()))
    elif method == "green":  # hacker: sisakan hoodie hijau + topeng, buang latar gelap
        r, g, b = [rgba[..., i].astype(int) for i in range(3)]
        keep = ((g > 110) & (g > r + 15)) | ((r > 170) & (g > 170) & (b > 160))
        keep = ndimage.binary_fill_holes(ndimage.binary_closing(keep, iterations=3))
        lab, n = ndimage.label(keep)
        sizes = ndimage.sum(keep, lab, range(1, n + 1))
        alpha = np.where(lab == 1 + int(np.argmax(sizes)), 255, 0)
    elif method == "poly":
        m = Image.new("L", img.size, 0)
        ImageDraw.Draw(m).polygon(opt["pts"], fill=255)
        alpha = np.array(m)
        if opt.get("grow"):  # lebarkan poligon agar seluruh outline ikut, lalu dirapikan snap_outline
            alpha = ndimage.binary_dilation(alpha > 0, iterations=opt["grow"]) * 255
    else:  # alpha bawaan
        alpha = rgba[..., 3]
    rgba[..., 3] = np.where(alpha > ALPHA_CUT, 255, 0)  # hard alpha, tanpa tepi blur
    for x0, y0, x1, y1 in opt.get("erase", ()):
        rgba[y0:y1, x0:x1, 3] = 0
    for (x0, y0, x1, y1), color, tol in opt.get("erase_color", ()):
        reg = rgba[y0:y1, x0:x1]
        reg[..., 3][np.abs(reg[..., :3].astype(int) - np.array(color)).max(axis=2) <= tol] = 0
    if "bright" in opt:  # kompensasi overlay gelap pada screenshot dialog
        rgba[..., :3] = np.clip(rgba[..., :3] * opt["bright"], 0, 255).astype(np.uint8)
    if method in ("rembg", "flood"):
        rgba = defringe(rgba, opt.get("defringe", 1 if name in ("team-trio", "dog") else 2))
    if "peel_white" in opt:  # kelupas garis stiker putih dari luar; berhenti di outline gelap
        pale = rgba[..., :3].min(axis=2) >= opt["peel_white"]
        clear = rgba[..., 3] == 0
        grown = ndimage.binary_dilation(clear, mask=clear | pale, iterations=0)
        rgba[..., 3][grown] = 0
    if "snap_outline" in opt:  # kelupas sisa latar dari luar; berhenti di outline gelap khas pixel art
        light = rgba[..., :3].max(axis=2) > 92
        clear = rgba[..., 3] == 0
        rgba[..., 3][ndimage.binary_dilation(clear, mask=clear | light, iterations=opt["snap_outline"])] = 0
    if method != "alpha":
        rgba = drop_specks(rgba)
    out = Image.fromarray(rgba)
    out = out.crop(out.getbbox())
    out.save(OUT / f"{name}.png")
    print(f"{name:14s} {method:6s} -> {out.size}")


def contact_sheet(path):
    """Lembar inspeksi di atas latar gelap DAN krem supaya halo/bagian terpotong terlihat."""
    files = sorted(OUT.glob("*.png"))
    cw, ch, cols = 600, 330, 3
    sheet = Image.new("RGB", (cw * cols, ch * ((len(files) + cols - 1) // cols)), (255, 0, 255))
    for i, f in enumerate(files):
        im = Image.open(f).convert("RGBA")
        k = min(290 / im.width, 290 / im.height)
        k = max(1, int(k)) if k >= 1 else k
        im = im.resize((int(im.width * k), int(im.height * k)), Image.NEAREST)
        x, y = (i % cols) * cw, (i // cols) * ch
        d = ImageDraw.Draw(sheet)
        d.rectangle([x, y, x + 299, y + ch - 1], fill=(26, 22, 43))
        d.rectangle([x + 300, y, x + 599, y + ch - 1], fill=(255, 248, 231))
        for off in (0, 300):
            sheet.paste(im, (x + off + (300 - im.width) // 2, y + 30), im)
        d.text((x + 6, y + 6), f.stem, fill=(255, 220, 0))
    sheet.save(path)


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    args = [a for a in sys.argv[1:] if not a.startswith("--sheet=")]
    for n in (args or JOBS):
        process(n)
    for a in sys.argv[1:]:
        if a.startswith("--sheet="):
            contact_sheet(a.split("=", 1)[1])
