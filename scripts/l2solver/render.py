"""Render the L2Solver portfolio tour with synthetic, abbreviated results."""

import subprocess
from functools import cache
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ASSETS = Path(__file__).resolve().parents[2] / 'assets' / 'l2solver'
SIZE = (648, 312)
FPS = 10
SCENE_SECONDS = 4
BG, BAR, RULE = '#101318', '#191e25', '#303843'
INK, MUTED, MINT, BLUE = '#eef2f6', '#a3afbf', '#83ddc1', '#a5c8f8'

# Commands are display text only. The rows condense each example for the gallery
SCENES = (
    ('L2Solver overview', '--help', (
        ('Wired', 'Audit, compare, export reports'),
        ('Wi-Fi', '802.11 policy assessment'),
        ('Forensics', 'Index, trace, recover files'),
        ('Linux L2', 'Passive and active checks'),
    )),
    ('Wired audit', 'assess lab.pcap --evidence', (
        ('Capture', '12,480 Ethernet frames'),
        ('Protocols', 'ARP, LLDP, DNS, TCP'),
        ('VLAN 20', '802.1Q tagged traffic'),
        ('Evidence', 'Frames #42, #86, #104'),
    )),
    ('Connection trace', 'relationships lab.pcap', (
        ('#112  DNS', 'docs.example'),
        ('#113  Reply', '192.0.2.10'),
        ('#118  TCP', '192.0.2.10:443'),
        ('Matched', 'docs.example → TCP 443'),
    )),
    ('Capture index', 'workbench index lab.pcap --directory db', (
        ('Input', 'lab.pcap'),
        ('Packets', '12,480 indexed'),
        ('Storage', 'SQLite'),
        ('Query', 'DNS and transport records'),
    )),
    ('File recovery', 'extract lab.pcap --output files', (
        ('TCP stream', 'Reassembled'),
        ('HTTP body', 'archive.zip'),
        ('ZIP check', 'Valid archive'),
        ('Manifest', 'files/manifest.json'),
    )),
    ('Wi-Fi assessment', 'wifi assess air.pcapng', (
        ('Network', 'Lab Wi-Fi'),
        ('Security', 'WPA3 Personal'),
        ('Management', 'Protected frames required'),
        ('Policy', 'Passed'),
    )),
    ('Baseline changes', 'baseline compare ref.json lab.pcap', (
        ('Reference', 'ref.json'),
        ('Current', 'lab.pcap'),
        ('Source MAC', '+ 02:00:00:00:00:42'),
        ('Result', '1 new source'),
    )),
)


@cache
def font(size, bold=False):
    face = 'JetBrains Mono:style=Bold' if bold else 'JetBrains Mono'
    path = subprocess.check_output(['fc-match', '-f', '%{file}', face], text=True)
    return ImageFont.truetype(path, size)


def write(draw, x, y, text, color, size=22, bold=False):
    style = font(size, bold)
    end = x + round(style.getlength(text))
    if end > SIZE[0] - 20:
        raise ValueError(f'Terminal line too long: {text}')
    draw.text((x, y), text, color, style, anchor='lm')
    return end


def frame(scene, tick):
    title, args, rows = SCENES[scene]
    image = Image.new('RGB', SIZE, BG)
    draw = ImageDraw.Draw(image)
    draw.rectangle((0, 0, SIZE[0], 54), BAR)
    draw.line((0, 54, SIZE[0], 54), RULE, 2)
    write(draw, 24, 26, '>_', MINT, 23, True)
    write(draw, 72, 26, title, INK, 23, True)
    write(draw, 477, 26, f'Sample  {scene + 1:02}/{len(SCENES):02}', MUTED, 19)

    # Keep the executable visible between scenes and type only the new arguments
    write(draw, 24, 93, '$', MUTED, 19)
    start = write(draw, 48, 93, 'l2solver ', MINT, 19, True)
    length = min(len(args), round(len(args) * tick / 10))
    end = write(draw, start, 93, args[:length], INK, 19)
    if tick < 11:
        draw.rectangle((end + 2, 82, end + 11, 104), MINT)

    # Reveal the rows once, leaving the completed result still for most of each scene
    for i, (key, value) in enumerate(rows):
        if tick < 11 + i:
            break
        y = 144 + i * 42
        write(draw, 25, y, key, MUTED)
        write(draw, 204, y, value, BLUE if i == 3 else INK)
    return image


def main():
    ASSETS.mkdir(parents=True, exist_ok=True)
    ticks = SCENE_SECONDS * FPS
    # The overview doubles as a useful still when motion is disabled
    poster = frame(0, ticks - 1)
    poster.save(ASSETS / 'poster.webp', lossless=True, method=6)
    palette = poster.quantize(colors=32)
    # Coalesce the reading pause into the final frame of each scene
    frames = []
    durations = []
    for scene in range(len(SCENES)):
        for tick in range(15):
            frames.append(frame(scene, tick).quantize(palette=palette, dither=Image.Dither.NONE))
            durations.append((ticks - tick if tick == 14 else 1) * 1000 // FPS)
    frames[0].save(ASSETS / 'l2solver.gif', save_all=True, append_images=frames[1:],
                   duration=durations, loop=0, optimize=True)


if __name__ == '__main__':
    main()
