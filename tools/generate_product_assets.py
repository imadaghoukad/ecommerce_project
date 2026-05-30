from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter


OUT = Path("assets")
OUT.mkdir(exist_ok=True)

PRODUCTS = [
    ("towel-set", "#f4efe7", "#5f8f8a", "#d88d61"),
    ("ceramic-mug", "#f7f1ea", "#b75d4a", "#2f6f6b"),
    ("steel-bottle", "#edf4f1", "#4f7f8a", "#d7a54f"),
    ("organizer-pouch", "#f3eee8", "#8f6f55", "#355f65"),
    ("care-bottle", "#f6f3ed", "#6f8d73", "#c98573"),
    ("gift-box", "#f5efe8", "#946b4d", "#3a7a75"),
]


def rounded(draw, xy, radius, fill, outline=None, width=1):
    draw.rounded_rectangle(xy, radius=radius, fill=fill, outline=outline, width=width)


def shadow_layer(size, box, radius):
    layer = Image.new("RGBA", size, (0, 0, 0, 0))
    draw = ImageDraw.Draw(layer)
    draw.rounded_rectangle(box, radius=radius, fill=(0, 0, 0, 54))
    return layer.filter(ImageFilter.GaussianBlur(14))


def base_image(bg):
    img = Image.new("RGB", (900, 700), bg)
    draw = ImageDraw.Draw(img)
    for y, alpha in [(70, 22), (580, 18)]:
        draw.ellipse((120, y, 780, y + 220), fill=(255, 255, 255))
    return img.convert("RGBA")


def save(img, name):
    img.convert("RGB").save(OUT / f"{name}.jpg", quality=92, optimize=True)


def towel(draw, primary, accent):
    draw.bitmap((0, 0), shadow_layer((900, 700), (220, 190, 690, 520), 42), fill=None)
    rounded(draw, (210, 190, 690, 520), 42, primary)
    rounded(draw, (255, 235, 650, 485), 34, "#fff7ef")
    for y in [285, 330, 375, 420]:
        draw.line((285, y, 625, y), fill=accent, width=8)
    rounded(draw, (520, 145, 685, 245), 32, accent)


def mug(draw, primary, accent):
    draw.bitmap((0, 0), shadow_layer((900, 700), (300, 185, 610, 535), 52), fill=None)
    rounded(draw, (300, 185, 610, 535), 52, primary)
    rounded(draw, (350, 155, 560, 215), 38, "#fff9f2")
    draw.arc((560, 270, 725, 430), start=270, end=90, fill=accent, width=34)
    draw.arc((575, 295, 690, 405), start=270, end=90, fill="#f7f1ea", width=44)
    draw.rectangle((345, 230, 565, 290), fill=accent)


def bottle(draw, primary, accent):
    draw.bitmap((0, 0), shadow_layer((900, 700), (335, 120, 565, 570), 58), fill=None)
    rounded(draw, (335, 155, 565, 570), 58, primary)
    rounded(draw, (385, 105, 515, 180), 24, accent)
    rounded(draw, (395, 75, 505, 125), 20, "#f5f0e9")
    rounded(draw, (375, 260, 525, 430), 38, "#ffffff")
    draw.line((405, 325, 495, 325), fill=accent, width=8)


def pouch(draw, primary, accent):
    draw.bitmap((0, 0), shadow_layer((900, 700), (210, 245, 705, 515), 42), fill=None)
    rounded(draw, (210, 245, 705, 515), 42, primary)
    rounded(draw, (235, 220, 515, 295), 32, accent)
    draw.line((250, 320, 665, 320), fill="#f7efe6", width=12)
    draw.line((290, 365, 630, 365), fill="#f7efe6", width=7)
    rounded(draw, (600, 300, 660, 355), 18, "#fff7ee")


def care(draw, primary, accent):
    draw.bitmap((0, 0), shadow_layer((900, 700), (335, 190, 565, 555), 44), fill=None)
    rounded(draw, (335, 190, 565, 555), 44, "#fbf8f2")
    rounded(draw, (382, 135, 518, 220), 22, accent)
    rounded(draw, (405, 105, 495, 145), 16, primary)
    rounded(draw, (372, 315, 528, 435), 28, primary)
    draw.line((395, 360, 505, 360), fill="#fff8ef", width=8)


def gift(draw, primary, accent):
    draw.bitmap((0, 0), shadow_layer((900, 700), (240, 230, 675, 540), 34), fill=None)
    rounded(draw, (240, 260, 675, 540), 34, "#fff8ee")
    draw.rectangle((435, 260, 480, 540), fill=accent)
    draw.rectangle((240, 345, 675, 390), fill=accent)
    rounded(draw, (205, 220, 710, 310), 28, primary)
    draw.arc((315, 150, 460, 280), start=190, end=360, fill=accent, width=18)
    draw.arc((455, 150, 600, 280), start=180, end=350, fill=accent, width=18)


DRAWERS = [towel, mug, bottle, pouch, care, gift]

for (name, bg, primary, accent), drawer in zip(PRODUCTS, DRAWERS):
    image = base_image(bg)
    d = ImageDraw.Draw(image)
    drawer(d, primary, accent)
    d.rounded_rectangle((46, 46, 854, 654), radius=36, outline=(255, 255, 255, 120), width=4)
    save(image, name)
