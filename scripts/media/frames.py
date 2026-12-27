"""Pack the changed regions of an opaque looping GIF into a lossless WebP."""

import json
import sys
from itertools import groupby
from pathlib import Path
from tempfile import TemporaryDirectory

from PIL import Image, ImageChops, ImageSequence


def spans(projection):
    # Closely spaced edits cost less as a single draw than as many tiny tiles
    start = end = offset = 0
    for changed, run in groupby(projection):
        count = sum(1 for _ in run)
        if changed:
            if offset - end > 24:
                yield start, end
                start = offset
            end = offset + count
        offset += count
    yield start, end


def changes(source):
    previous = None
    patches = []
    for frame in ImageSequence.Iterator(source):
        if frame.info['duration'] <= 0:
            raise ValueError('Each GIF frame needs a positive duration')
        rgb = frame.convert('RGB')
        diff = ImageChops.difference(rgb, previous) if previous else None
        box = diff.getbbox() if diff else (0, 0, *rgb.size)
        if not box:
            # Consecutive identical frames need only one draw and a longer hold
            patches[-1][0] += frame.info['duration']
            continue
        if previous is None:
            # The first draw resets the entire stage on every loop
            patches.append([frame.info['duration'], rgb, (0, 0)])
        else:
            red, green, blue = diff.crop(box).split()
            mask = ImageChops.lighter(ImageChops.lighter(red, green), blue).point(lambda v: 255 if v else 0)
            # Cut away wide empty bands between independent changes
            columns, rows = mask.getprojection()
            for y, bottom in spans(rows):
                for x, right in spans(columns):
                    tile = mask.crop((x, y, right, bottom))
                    bounds = tile.getbbox()
                    if not bounds:
                        continue
                    left, top = box[0] + x + bounds[0], box[1] + y + bounds[1]
                    alpha = tile.crop(bounds)
                    patch = rgb.crop((left, top, left + alpha.width, top + alpha.height))
                    patch.putalpha(alpha)
                    patches.append([0, patch, (left, top)])
            # Only the last patch holds the frame until the next update
            patches[-1][0] = frame.info['duration']
        previous = rgb
    return patches


def pack(patches):
    # Pack tallest first in horizontal rows, keeping playback order in the index
    width = 2048
    x = y = height = 0
    positions = {}
    for i, (_, patch, _) in sorted(enumerate(patches), key=lambda item: -item[1][1].height):
        if x + patch.width > width:
            x, y, height = 0, y + height, 0
        if patch.width > width or y + patch.height > 4096:
            raise ValueError('Animation exceeds the sheet size budget')
        positions[i] = (x, y)
        height = max(height, patch.height)
        x += patch.width

    sheet = Image.new('RGBA', (width, y + height))
    timeline = []
    for i, (duration, patch, target) in enumerate(patches):
        sheet.paste(patch, positions[i])
        timeline.append([duration, *positions[i], *patch.size, *target])
    return sheet, timeline


def render(path):
    with Image.open(path) as source:
        sheet, timeline = pack(changes(source))
    output = path.parents[1] / 'frames'
    output.mkdir(exist_ok=True)
    with TemporaryDirectory(dir=output) as temporary:
        # On compact text changes, opaque rectangles can cost less than the alpha mask
        candidates = []
        for mode in ('RGB', 'RGBA'):
            target = Path(temporary) / (mode + '.webp')
            if mode == 'RGB':
                # Retain the RGB values of unchanged pixels when omitting alpha
                image = sheet.convert('RGB')
            else:
                image = sheet
            image.save(target, lossless=True, quality=90, method=5)
            candidates.append(target)
        index = Path(temporary) / 'timeline.json'
        index.write_text(json.dumps(timeline, separators=(',', ':')) + '\n')
        smallest = min(candidates, key=lambda file: file.stat().st_size)
        smallest.replace(output / (path.stem + '.webp'))
        index.replace(output / (path.stem + '.json'))


if __name__ == '__main__':
    for argument in sys.argv[1:]:
        render(Path(argument).resolve())
