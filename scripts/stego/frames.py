import math
import subprocess

from PIL import Image, ImageDraw, ImageFont, ImageOps

from model import EXAMPLE_BITS, STAGES, replace_lsb, stage_at

SIZE = (960, 680)
BACKGROUND = '#10131c'
WHITE = '#f0f0f5'
MUTED = '#b6bdce'
BLUE = '#a7b6ff'
PINK = '#e5a6c2'
LINE = '#394057'
BOX = (34, 110, 926, 600)


def font(family, size):
    # Font discovery keeps the render script independent of local font paths
    path = subprocess.check_output(['fc-match', family, '-f', '%{file}'], text=True).strip()
    return ImageFont.truetype(path, size)


class Illustration:
    def __init__(self, source):
        self.fonts = {size: font('monospace', size) for size in (24, 26, 28, 32, 36, 40)}
        self.cover = ImageOps.fit(Image.open(source).convert('RGB'), (892, 490), centering=(.5, .35))
        self.points = [(160, 333), (633, 392), (392, 274), (802, 254), (267, 352), (579, 313), (454, 196), (749, 338)]
        # A warm midtone makes the enlarged color patch and its binary value legible
        self.points[0] = min(
            ((x, y) for y in range(240, 470, 2) for x in range(80, 850, 2)),
            key=lambda point: sum((value - target) ** 2 for value, target in zip(self.cover.getpixel(point), (174, 128, 91))),
        )
        # An even starting red value makes the first illustrated write change 0 to 1
        x, y = self.points[0]
        red, green, blue = self.cover.getpixel((x, y))
        self.cover.putpixel((x, y), (red & 0xFE, green, blue))
        self.after = self.cover.copy()
        for index, point in enumerate(self.points):
            channels = list(self.after.getpixel(point))
            channel = index % 3
            channels[channel] = replace_lsb(channels[channel], EXAMPLE_BITS[index])
            self.after.putpixel(point, tuple(channels))
        self.before_red = self.cover.getpixel(self.points[0])[0]
        self.after_red = self.after.getpixel(self.points[0])[0]
        self.changed = sum(self.cover.getpixel(point) != self.after.getpixel(point) for point in self.points)

    def text(self, draw, xy, value, size=26, color=WHITE):
        draw.text(xy, value, font=self.fonts[size], fill=color)

    def panel(self, draw, bounds, fill=BACKGROUND, outline=LINE, radius=8):
        draw.rounded_rectangle(bounds, radius=radius, fill=fill, outline=outline, width=2)

    def frame(self, seconds):
        stage, progress = stage_at(seconds)
        canvas = Image.new('RGB', SIZE, BACKGROUND)
        scene = self.after if stage in ('scatter', 'reveal') else self.cover
        if stage in ('encrypt', 'pixel'):
            scene = Image.blend(scene, Image.new('RGB', scene.size, BACKGROUND), .85)
        canvas.paste(scene, BOX[:2])
        draw = ImageDraw.Draw(canvas)
        index = next(i for i, step in enumerate(STAGES) if step[0] == stage)
        titles = ('A note and a cover image', 'Encrypt the note', 'Change one bit', 'Distribute the bits', 'Compare the images')
        self.text(draw, (34, 33), titles[index], 40)
        self.text(draw, (813, 38), f'{index+1:02} / {len(STAGES):02}', 24, PINK)
        for i in range(len(STAGES)):
            x = 34 + i * 180
            draw.rounded_rectangle((x, 636, x+172, 644), 4, PINK if i <= index else LINE)

        if stage == 'note':
            # The paper slides up as the typed message appears
            y = 414 + round(28 * max(0, 1 - progress * 4))
            self.panel(draw, (65, y, 678, y+149), '#f6edda', '#f6edda')
            self.text(draw, (95, y+20), 'note.txt', 24, '#645468')
            message = 'Meet me under the moon.'
            count = int(progress * 39)
            self.text(draw, (95, y+72), message[:count], 36, '#282039')
            if count < len(message):
                x = draw.textlength(message[:count], self.fonts[36]) + 99
                draw.line((x, y+74, x, y+111), '#905372', 3)

        elif stage == 'encrypt':
            self.panel(draw, (68, 226, 380, 487))
            self.text(draw, (96, 262), 'note.txt', 32, BLUE)
            self.text(draw, (96, 342), 'Meet me under', 28)
            self.text(draw, (96, 391), 'the moon.', 28)
            self.panel(draw, (550, 226, 894, 487))
            self.text(draw, (578, 262), 'Encrypted data', 32, PINK)
            # Example bytes appear in reading order
            for i, byte in enumerate('A7 3F 90 6C 11 D2 48 B0'.split()):
                if progress * 12 > i + 1:
                    self.text(draw, (582 + (i % 4)*77, 342 + (i//4)*49), byte, 32, PINK if i == 0 else WHITE)
            draw.line((380, 356, 549, 356), BLUE, 3)
            x = 415 + round(102 * min(progress * 2, 1))
            draw.arc((x-15, 326, x+15, 358), 180, 360, PINK, 6)
            draw.rounded_rectangle((x-24, 344, x+24, 380), 5, PINK)
            draw.ellipse((x-5, 356, x+5, 366), fill=BACKGROUND)

        elif stage == 'pixel':
            self.pixel(canvas, draw, progress)

        elif stage == 'scatter':
            # Follow one byte across the example positions
            for i, (x, y) in enumerate(self.points):
                elapsed = progress * 9 - i
                if elapsed < 0:
                    break
                x, y = BOX[0]+x, BOX[1]+y
                r = round(10 + 25 * max(0, 1-elapsed))
                draw.ellipse((x-r, y-r, x+r, y+r), outline=PINK, width=4)
            self.panel(draw, (60, 134, 540, 206))
            self.text(draw, (81, 154), 'A7', 26, PINK)
            for i, bit in enumerate(EXAMPLE_BITS):
                self.text(draw, (153+i*47, 151), str(bit), 28, PINK if progress*9 >= i else MUTED)

        else:
            # The moving divider compares the actual source and modified pixels
            split = round(446 + 184 * math.sin(progress * math.tau) * (1 - progress))
            canvas.paste(self.cover.crop((0, 0, split, 490)), BOX[:2])
            x = BOX[0] + split
            draw.line((x, 110, x, 600), fill=PINK, width=3)
            draw.ellipse((x-13, 342, x+13, 368), fill=PINK)
            self.panel(draw, (58, 130, 229, 189))
            self.text(draw, (81, 143), 'Original', 26)
            self.panel(draw, (691, 130, 901, 189))
            self.text(draw, (712, 143), 'With note', 26, PINK)
            self.panel(draw, (60, 507, 641, 576))
            self.text(draw, (80, 523), f'{self.changed} channel values changed by 1', 28)
        return canvas

    def pixel(self, canvas, draw, progress):
        changed = progress >= .54
        source = self.after if changed else self.cover
        x, y = self.points[0]
        patch = source.crop((x-4, y-4, x+5, y+5))
        canvas.paste(patch.resize((324, 324), Image.Resampling.NEAREST), (56, 176))
        for i in range(10):
            draw.line((56+i*36, 176, 56+i*36, 500), fill=LINE)
            draw.line((56, 176+i*36, 380, 176+i*36), fill=LINE)
        draw.rectangle((200, 320, 236, 356), outline=PINK, width=4)
        self.text(draw, (56, 526), 'Selected pixel', 26, MUTED)
        self.text(draw, (426, 172), 'Red channel', 32, BLUE)
        self.text(draw, (426, 246), f'Before   {self.before_red}', 26, MUTED)
        self.text(draw, (426, 298), f'{self.before_red:08b}', 40)
        self.text(draw, (426, 399), 'After', 26, MUTED)
        if changed:
            self.text(draw, (565, 399), str(self.after_red), 26, PINK)
            self.text(draw, (426, 451), f'{self.after_red:08b}'[:-1], 40)
            self.text(draw, (595, 451), '1', 40, PINK)
        draw.line((595, 351, 619, 351), PINK, 4)
        # The low bit travels from the sample byte to the new channel value
        self.text(draw, (772, 289), 'A7', 32, PINK)
        t = min(1, max(0, (progress - .15) / .39))
        if t < 1:
            x = round(790 - 183*t)
            y = round(380 + 93*t*t)
            draw.ellipse((x-26, y-26, x+26, y+26), fill=PINK)
            draw.text((x, y), '1', font=self.fonts[32], fill=BACKGROUND, anchor='mm')
