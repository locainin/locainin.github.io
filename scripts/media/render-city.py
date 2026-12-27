"""Paint a straight-down night view for Articles with Pillow and NumPy."""

import json
from itertools import pairwise
from pathlib import Path
from random import Random

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parents[2]
OUTPUT = ROOT / 'assets/images/city.webp'
# The live traffic layer uses the same street centers and camera framing
PLAN = json.loads((ROOT / 'src/articles/city.json').read_text())
SIZE = tuple(PLAN['size'])
STREETS = PLAN['streets']
AVENUES = PLAN['avenues']
BOULEVARD = PLAN['boulevard']
AMBER = (255, 164, 78)
ICE = (156, 204, 255)
WHITE = (255, 232, 180)
RED = (255, 47, 26)


def render():
    rng = Random(39)
    ground = Image.new('RGB', SIZE, '#0c101c')
    spill = Image.new('RGB', SIZE)
    glow = ImageDraw.Draw(spill)
    lights = Image.new('RGB', SIZE)
    draw = ImageDraw.Draw(ground)
    light = ImageDraw.Draw(lights)

    def road(center, half, length, crossings, vertical=False):
        # Draw in lane coordinates so headlights always face the direction of travel
        def box(start, side, end, far):
            lo, hi = sorted((start, end))
            left, right = sorted((center + side, center + far))
            return (left, lo, right, hi) if vertical else (lo, left, hi, right)

        draw.rectangle(box(0, -half, length, half), '#222637')
        for sign in (-1, 1):
            draw.rectangle(box(0, sign * half, length, sign * (half - 2)), '#464956')
            for pos in range(0, length, 29):
                draw.rectangle(box(pos, sign, pos + 14, sign), '#646054')
                if half > 40:
                    draw.rectangle(box(pos, sign * 27, pos + 9, sign * 27), '#626170')
            for pos in range(rng.randrange(80), length, 110):
                if all(abs(pos - cross) > 70 for cross in crossings):
                    glow.ellipse(box(pos - 15, sign * half - 15, pos + 15, sign * half + 15), (76, 48, 27))
                    light.ellipse(box(pos - 3, sign * half - 3, pos + 3, sign * half + 3), AMBER)

        for cross in crossings:
            clearance = 54 if vertical and cross == BOULEVARD else 34
            draw.rectangle(box(cross - clearance, -half, cross + clearance, half), '#222637')
            for side in (-1, 1):
                stop = cross + side * (clearance + 10)
                for stripe in range(-half + 4, half - 3, 8):
                    draw.rectangle(box(stop, stripe, stop + side * 10, stripe + 3), '#656674')

    for x in STREETS:
        road(x, 34, SIZE[1], AVENUES, True)
    for y in AVENUES:
        road(y, 54 if y == BOULEVARD else 34, SIZE[0], STREETS)

    def roof(x, y, w, h):
        # Parapets, access rooms and condenser fans are only visible from above
        draw.rectangle((x - 6, y - 6, x + w + 7, y + h + 8), '#080c18')
        color = rng.choice(['#262d43', '#1c2438', '#303448', '#222739', '#33384d'])
        draw.rectangle((x, y, x + w, y + h), color, '#44495f', 3)
        draw.rectangle((x + 6, y + 6, x + w - 6, y + h - 6), outline='#111725', width=2)
        for seam in range(x + 25, x + w - 10, 28):
            draw.line((seam, y + 9, seam, y + h - 9), '#1a2233')
        ax, ay = x + rng.randint(14, w - 76), y + rng.randint(14, h - 72)
        detail = rng.randrange(4)
        if detail == 0:
            # A recessed stairwell and narrow skylights
            draw.rectangle((ax, ay, ax + 48, ay + 32), '#101321', '#404458', 2)
            for pane in range(ax + 5, ax + 42, 10):
                draw.rectangle((pane, ay + 5, pane + 7, ay + 26), '#59617c')
        elif detail == 1 and min(w, h) > 160 and x % 5 == 0:
            cx, cy = x + w // 2, y + h // 2
            draw.ellipse((cx - 49, cy - 49, cx + 49, cy + 49), '#22293b', '#656879', 3)
            for side in (-14, 14):
                draw.line((cx + side, cy - 21, cx + side, cy + 21), '#797983', 6)
            draw.line((cx - 14, cy, cx + 14, cy), '#797983', 6)
        elif detail == 2:
            for row in range(y + 20, y + h - 38, 36):
                draw.rectangle((x + 20, row, x + w - 22, row + 27), '#161e32', '#424b60')
                for panel in range(x + 42, x + w - 22, 24):
                    draw.line((panel, row, panel, row + 27), '#394359')
        else:
            draw.rectangle((ax + 3, ay + 4, ax + 62, ay + 34), '#0b1120')
            draw.rectangle((ax, ay, ax + 58, ay + 28), '#43495e', '#63657a')
            for fan in (ax + 5, ax + 34):
                draw.ellipse((fan, ay + 4, fan + 19, ay + 23), '#141a29', '#747681')
            draw.line((ax + 26, ay + 29, ax + 26, y + h - 8), '#565b70', 3)
        if rng.random() < .32:
            light.ellipse((ax, ay, ax + 3, ay + 3), RED)
        # Broken strips of exterior light spill into the service alleys
        tint = tuple(int(value * .55) for value in rng.choice([WHITE, AMBER, ICE]))
        for side in (x - 3, x + w + 2):
            for pos in range(y + 9, y + h - 10, 16):
                if rng.random() < .27:
                    light.rectangle((side, pos, side + 1, pos + 7), tint)
        for pos in range(x + 10, x + w - 14, 19):
            if rng.random() < .36:
                light.rectangle((pos, y + h + 2, pos + 9, y + h + 3), tint)

    # Hand-placed footprints leave a courtyard, a parking lot and narrow side streets
    plans = [
        [(0, 0, 200, 330), (220, 0, 280, 132), (250, 230, 250, 114)],
        [(0, 5, 312, 145), (330, 5, 111, 145), (0, 170, 158, 180), (180, 240, 265, 110)],
        [(0, 0, 160, 354), (180, 0, 240, 125), (440, 0, 203, 155),
         (448, 175, 195, 175), (180, 245, 244, 108)],
        [(10, 0, 235, 165), (270, 0, 215, 165), (0, 185, 120, 168), (140, 182, 345, 165)],
        [(0, 0, 150, 180), (0, 200, 150, 143), (170, 0, 174, 340), (365, 0, 135, 225)],
        [(0, 0, 225, 208), (0, 228, 226, 113), (248, 0, 190, 127), (248, 150, 190, 190)],
        [(0, 0, 280, 120), (0, 140, 135, 200), (155, 140, 126, 200), (465, 0, 180, 340)],
        [(0, 0, 215, 345), (240, 0, 246, 120), (240, 145, 123, 198), (382, 145, 105, 198)],
    ]
    for row, top in enumerate((768, 1332)):
        for column, left in enumerate(STREETS[1:-2]):
            for dx, dy, width, height in plans[row * 4 + column]:
                roof(left + 78 + dx, top + dy, width, height)

    # Fill the outer blocks beyond the original courtyard district
    for row, top in enumerate(AVENUES[:-1]):
        for column, (left, right) in enumerate(pairwise(STREETS)):
            if row in (1, 2) and 1 <= column <= 4:
                continue
            width = right - left - 176
            split = rng.randint(165, width - 165)
            for x, w in [(left + 78, split), (left + 98 + split, width - split)]:
                if rng.random() < .4:
                    roof(x, top + 94, w, 340)
                else:
                    roof(x, top + 94, w, 153)
                    roof(x, top + 270, w, 164)
    for x in (30, 4380):
        for top in AVENUES[:-1]:
            roof(x, top + 95, 161, 340)

    for x in (2570, 2650):
        for y in range(1340, 1650, 17):
            draw.line((x, y, x + 34, y), '#505261')
            if rng.random() < .7:
                draw.rounded_rectangle((x + 4, y + 3, x + 28, y + 13), 2, rng.choice(['#323750', '#666875']))
    for x, y in [(2560, 947), (1340, 949), (2875, 1510)]:
        for _ in range(90):
            cx, cy = rng.gauss(x, 29), rng.gauss(y, 18)
            size = rng.randrange(6, 18)
            draw.ellipse((cx - size, cy - size, cx + size, cy + size), rng.choice(['#101e25', '#182b31', '#0a141c']))

    # Small trees along the sidewalks soften the rectangular edges
    for y in (610, 740, 1158, 1310, 1704, 1830):
        for x in range(30, SIZE[0], 32):
            if min(abs(x - cross) for cross in STREETS) < 65 or rng.random() < .43:
                continue
            for _ in range(14):
                cx, cy = rng.gauss(x, 6), rng.gauss(y, 5)
                draw.ellipse((cx - 7, cy - 7, cx + 7, cy + 7), rng.choice(['#101b24', '#233138', '#09121e']))

    # Scatter only the lamps, preserving the dark roof silhouettes and sharp car details
    pixels = np.asarray(ground, dtype=np.float32).copy()
    pixels += np.asarray(spill.filter(ImageFilter.GaussianBlur(9)))
    for radius, gain in [(0, .61), (2, .42), (8, .95), (21, 1.8)]:
        layer = lights.filter(ImageFilter.GaussianBlur(radius)) if radius else lights
        pixels += gain * np.asarray(layer, dtype=np.float32)
    scene = Image.fromarray(np.minimum(pixels, 255).astype('uint8'))
    # Rotate the street plan in its own plane without tilting the camera
    x, y = (SIZE[0] - PLAN['width']) // 2, (SIZE[1] - PLAN['height']) // 2
    view = scene.rotate(PLAN['angle'], Image.Resampling.BICUBIC).crop((x, y, SIZE[0] - x, SIZE[1] - y))
    return view.resize((2880, 960), Image.Resampling.LANCZOS)


if __name__ == '__main__':
    panorama = render()
    panorama.save(OUTPUT, quality=90, method=6)
    # Crop around the same 15% anchor as the phone background and traffic canvas
    width = panorama.width // 2
    left = round((panorama.width - width) * .15)
    mobile = panorama.crop((left, 0, left + width, panorama.height))
    mobile.save(OUTPUT.with_name('city-mobile.webp'), quality=90, method=6)
