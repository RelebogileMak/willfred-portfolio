"""Generate the responsive portrait, favicons, and social share image.

Run from anywhere after replacing the source portrait:
    python scripts/generate-assets.py

Requires Pillow. The untouched original lives in assets-src/ and is never
served; only the generated files in public/ ship with the site.
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
SRC = ROOT / "assets-src" / "willfred-profile-original.png"

BG = (22, 23, 22)
CREAM = (244, 241, 234)
MUTED = (170, 169, 159)
LIME = (182, 212, 62)

FONT_DIR = Path(r"C:\Windows\Fonts")


def load_font(size, bold=True):
    names = ("segoeuib.ttf", "arialbd.ttf") if bold else ("segoeui.ttf", "arial.ttf")
    for name in names:
        candidate = FONT_DIR / name
        if candidate.exists():
            return ImageFont.truetype(str(candidate), size)
    return ImageFont.load_default()


def center_text(draw, text, font, fill, box):
    """Draw text centered horizontally inside box=(x0, y0, x1, y1), top-aligned at y0."""
    x0, y0, x1, _ = box
    left, top, right, bottom = draw.textbbox((0, 0), text, font=font)
    draw.text((x0 + (x1 - x0 - (right - left)) / 2 - left, y0 - top), text, font=font, fill=fill)


# ---------------------------------------------------------------- portrait
source = Image.open(SRC).convert("RGB")
src_w, src_h = source.size
print(f"source portrait: {src_w}x{src_h} ({SRC.stat().st_size / 1024 / 1024:.2f} MB)")

for width in (400, 800):
    height = round(width * src_h / src_w)
    resized = source.resize((width, height), Image.Resampling.LANCZOS)
    webp = PUBLIC / f"willfred-profile-{width}.webp"
    jpg = PUBLIC / f"willfred-profile-{width}.jpg"
    resized.save(webp, "WEBP", quality=82, method=6)
    resized.save(jpg, "JPEG", quality=82, optimize=True, progressive=True)
    print(f"  {webp.name}: {webp.stat().st_size / 1024:.1f} KB   {jpg.name}: {jpg.stat().st_size / 1024:.1f} KB")


# ---------------------------------------------------------------- monogram
def monogram(size, rounded=True, transparent=True):
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)
    box = [0, 0, size - 1, size - 1]
    radius = int(size * 0.22) if rounded else 0
    if transparent:
        draw.rounded_rectangle(box, radius=radius, fill=BG)
    else:
        draw.rectangle([0, 0, size, size], fill=BG)
    font = load_font(int(size * 0.38))
    left, top, right, bottom = draw.textbbox((0, 0), "WM", font=font)
    draw.text(
        ((size - (right - left)) / 2 - left, (size - (bottom - top)) / 2 - top - size * 0.02),
        "WM",
        font=font,
        fill=LIME,
    )
    return img


for size in (16, 32, 48, 180, 192, 512):
    icon = monogram(size, transparent=(size != 180))
    name = "apple-touch-icon.png" if size == 180 else f"favicon-{size}x{size}.png"
    icon.save(PUBLIC / name)
    print(f"  {name}")

# favicon.ico needs a reasonably large base to downsample from
monogram(256).save(PUBLIC / "favicon.ico", format="ICO", sizes=[(16, 16), (32, 32), (48, 48)])
print("  favicon.ico")

# ---------------------------------------------------------------- OG image
OG_W, OG_H = 1200, 630
og = Image.new("RGB", (OG_W, OG_H), BG)
draw = ImageDraw.Draw(og)

draw.rectangle([0, 0, OG_W, 10], fill=LIME)

PAD = 74
TEXT_RIGHT = 790

title_font = load_font(94)
name_font = load_font(96)
role_font = load_font(31)
stack_font = load_font(24, bold=False)

draw.text((PAD, 150), "WILLFRED", font=title_font, fill=CREAM)
draw.text((PAD, 244), "MAKGATO", font=name_font, fill=CREAM)

draw.rectangle([PAD, 372, PAD + 92, 378], fill=LIME)

draw.text((PAD, 410), "FULL-STACK DEVELOPER", font=role_font, fill=LIME)
draw.text((PAD, 468), "React  ·  TypeScript  ·  Node.js", font=stack_font, fill=MUTED)
draw.text((PAD, 502), "PostgreSQL  ·  Java / Spring Boot  ·  Docker", font=stack_font, fill=MUTED)

# portrait panel on the right
panel_w = 330
panel_h = round(panel_w * src_h / src_w)
panel_x = OG_W - PAD - panel_w
panel_y = (OG_H - panel_h) // 2
portrait = source.resize((panel_w, panel_h), Image.Resampling.LANCZOS).convert("L").convert("RGB")

mask = Image.new("L", (panel_w, panel_h), 0)
ImageDraw.Draw(mask).rounded_rectangle([0, 0, panel_w - 1, panel_h - 1], radius=18, fill=255)
og.paste(portrait, (panel_x, panel_y), mask)
draw.rounded_rectangle(
    [panel_x, panel_y, panel_x + panel_w - 1, panel_y + panel_h - 1],
    radius=18,
    outline=(70, 72, 66),
    width=2,
)

og.save(PUBLIC / "og-image.png", optimize=True)
print(f"  og-image.png: {(PUBLIC / 'og-image.png').stat().st_size / 1024:.1f} KB")
