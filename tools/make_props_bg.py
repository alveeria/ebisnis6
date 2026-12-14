"""Ikon pixel buatan sendiri (properti yang tak tersedia sebagai aset resmi) + 4 background ruangan tanpa HUD."""
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

ROOT = Path(__file__).resolve().parents[1]
RAW, OUT, BG = ROOT / "assets" / "raw", ROOT / "assets" / "cutouts", ROOT / "assets" / "bg"

PAL = {"k": (38, 28, 53), "y": (255, 209, 71), "o": (255, 159, 28), "w": (255, 248, 231),
       "r": (231, 29, 54), "g": (46, 204, 113), "d": (27, 140, 78), "c": (46, 196, 182),
       "p": (155, 93, 229), "s": (150, 150, 170), "b": (122, 74, 40)}


def disc(size, paint):
    """Bentuk dasar berbasis fungsi pada grid kecil, lalu diberi outline 1 piksel."""
    a = np.zeros((size, size, 4), np.uint8)
    for y in range(size):
        for x in range(size):
            c = paint(x + .5 - size / 2, y + .5 - size / 2)
            if c:
                a[y, x] = (*PAL[c], 255)
    solid = a[..., 3] > 0
    a[ndimage.binary_dilation(solid) & ~solid] = (*PAL["k"], 255)
    return a


def rows(art):
    w = max(map(len, art))
    a = np.zeros((len(art) + 2, w + 2, 4), np.uint8)
    for y, line in enumerate(art):
        for x, ch in enumerate(line):
            if ch in PAL:
                a[y + 1, x + 1] = (*PAL[ch], 255)
    solid = a[..., 3] > 0
    a[ndimage.binary_dilation(solid) & ~solid] = (*PAL["k"], 255)
    return a


def coin(x, y):
    r = (x * x + y * y) ** .5
    if r > 7.4: return None
    dollar = ["..#..", ".####", "#.#..", ".###.", "..#.#", "####.", "..#.."]
    i, j = int(x + 2.5), int(y + 3.5)
    if 0 <= i < 5 and 0 <= j < 7 and dollar[j][i] == "#": return "w"
    return "o" if r > 5.6 else "y"


def globe(x, y):
    if (x * x + y * y) ** .5 > 7.4: return None
    land = ((x + 3) ** 2 + (y + 2) ** 2 < 11) or ((x - 3) ** 2 + (y - 3) ** 2 < 8) or ((x - 4) ** 2 + (y + 4) ** 2 < 4)
    return "g" if land else "c"


ICONS = {
    "trophy": rows(["..yyyyyyyyyy..", "ooyywyyyyyyyoo", "o.yywyyyyyyy.o", "o.yywyyyyyyy.o", ".ooyyyyyyyyoo.", "....yyyyyy....",
                    ".....yyyy.....", "......oo......", "......oo......", "....yyyyyy....", "...bbbbbbbb...", "...bwwwwwwb...", "...bbbbbbbb..."]),
    "bug": rows(["k..........k", ".k........k.", "..k.rrrr.k..", "....wkkw....", "kk.kkkkkk.kk", "..rrrkkrrr..", ".rrkrkkrkrr.",
                 "krrrrkkrrrrk", "..rkrkkrkr..", ".krrrkkrrrk.", "k..rrkkrr..k", "....rrrr...."]),
    "panic": rows([".....rr.....", "....rrrr....", "....rwwr....", "...rrwwrr...", "...rrwwrr...", "..rrrwwrrr..", "..rrrwwrrr..",
                   ".rrrrrrrrrr.", ".rrrrwwrrrr.", "rrrrrwwrrrrr", "rrrrrrrrrrrr"]),
    "bulb": rows(["...yyyy...", ".yywwyyyy.", "yywyyyyyyy", "yywyyyyyyy", "yyyoyyoyyy", ".yyyooyyy.", "..yyooyy..", "...yooy...",
                  "...ssss...", "...kkkk...", "...ssss...", "....ss...."]),
    "boost": rows([".....gg.....", "....gggg....", "...ggwggg...", "..ggwgggdg..", ".ggwggggddg.", "gggggggddddg", "...ggggdd...",
                   "...ggggdd...", "...ggggdd...", "...ggggdd...", "...oo..oo...", "....y..y...."]),
    "question": rows(["..pppppp..", ".ppwpppppp", "ppp....ppp", "ppp....ppp", "......pppp", ".....ppp..", "....ppp...",
                      "....ppp...", "..........", "....ppp...", "....ppp..."]),
    "mail": rows(["wwwwwwwwwwwwww", "wswwwwwwwwwwsw", "wwswwwwwwwwsww", "wwwswwwwwwswww", "wwwwswwwwswwww", "wwwwwsrrswwwww",
                  "wwwwwwrrwwwwww", "wwwwwwwwwwwwww", "wwwwwwwwwwwwww"]),
    "coin": disc(17, coin),
    "globe": disc(17, globe),
}


def coin_stack():
    c = Image.fromarray(ICONS["coin"])
    s = Image.new("RGBA", (46, 34))
    for x, y in [(0, 15), (13, 17), (26, 14), (7, 6), (20, 5), (14, 0)]:
        s.alpha_composite(c, (x, y))
    return s.crop(s.getbbox())


def save_icons():
    for name, a in ICONS.items():
        im = Image.fromarray(a)
        im = im.crop(im.getbbox())
        im.resize((im.width * 8, im.height * 8), Image.NEAREST).save(OUT / f"ico-{name}.png")
    s = coin_stack()
    s.resize((s.width * 8, s.height * 8), Image.NEAREST).save(OUT / "ico-coins.png")


def backdrop():
    yy = np.linspace(0, 1, 1080)[:, None, None]
    a = (np.array([46, 38, 76]) * (1 - yy) + np.array([20, 16, 33]) * yy).repeat(1920, 1)
    a[::48, :, :] += 9
    a[:, ::48, :] += 9
    return Image.fromarray(a.clip(0, 255).astype(np.uint8)).convert("RGBA")


def isolate_room(file, box, tol):
    """Potong ruangan isometrik dari latar abu-abu screenshot (menyingkirkan HUD game)."""
    im = np.array(Image.open(RAW / file).convert("RGBA").crop(box))
    rgb = im[..., :3].astype(int)
    corner = np.median(rgb[:12, :12].reshape(-1, 3), axis=0)
    like = np.abs(rgb - corner).max(axis=2) <= tol
    lab, _ = ndimage.label(like)
    edge = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    solid = ~np.isin(lab, list(edge))
    solid = ndimage.binary_opening(solid, iterations=2)
    lab, n = ndimage.label(solid)
    sizes = ndimage.sum(solid, lab, range(1, n + 1))
    solid = ndimage.binary_fill_holes(lab == 1 + int(np.argmax(sizes)))
    im[..., 3] = np.where(solid, 255, 0)
    out = Image.fromarray(im)
    return out.crop(out.getbbox())


def place_room(room, height, name):
    k = height / room.height
    room = room.resize((int(room.width * k), height), Image.NEAREST)
    bg = backdrop()
    bg.alpha_composite(room, ((1920 - room.width) // 2, (1080 - height) // 2 + 20))
    bg.convert("RGB").save(BG / name, quality=92)


def untitled(file, name):
    """Render 'OFFICE n' resmi: judul ditimpa potongan latar pada baris yang sama."""
    im = Image.open(RAW / file).convert("RGB")
    im.paste(im.crop((40, 60, 680, 200)), (640, 60))
    im.save(BG / name, quality=92)


if __name__ == "__main__":
    BG.mkdir(parents=True, exist_ok=True)
    save_icons()
    place_room(isolate_room("steam_ss10.jpg", (610, 280, 1325, 796), 13), 940, "stage1-bedroom.jpg")
    place_room(isolate_room("gg_office_small.jpg", (435, 195, 1490, 1000), 12), 940, "stage2-garage.jpg")
    untitled("gg_office3.jpg", "stage3-startup-office.jpg")
    untitled("gg_office4.jpg", "stage4-unicorn-hq.jpg")
    print("props + backgrounds selesai")
