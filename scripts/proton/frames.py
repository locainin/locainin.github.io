from functools import lru_cache
import subprocess

from PIL import Image, ImageDraw, ImageFont

DURATION = 14
SIZE = (720, 480)
BACKGROUND = '#111626'
INK = '#e8eaf0'
BLUE = '#a9b9ff'
AMBER = '#ffc27e'

STAGES = (
    ('select', 0, 3),
    ('inspect', 3, 5.5),
    ('handoff', 5.5, 8.3),
    ('load', 8.3, 11.1),
    ('verify', 11.1, DURATION),
)

TITLES = {
    'select': 'Proton processes',
    'inspect': 'Architecture check',
    'handoff': 'Request status',
    'load': 'Module list',
    'verify': 'Path verification',
}
LINE = '#424c6a'
SURFACE = '#1c2640'
MUTED = '#b9c3d8'


def stage_at(seconds):
    time = max(0, min(DURATION, seconds))
    for name, start, end in STAGES:
        if time < end or name == 'verify':
            return name, (time - start) / (end - start)


def smooth(value):
    value = max(0, min(1, value))
    return value * value * (3 - 2 * value)


@lru_cache(maxsize=None)
def font(size):
    path = subprocess.check_output(
        ['fc-match', '-f', '%{file}', 'JetBrains Mono'], text=True,
    ).strip()
    return ImageFont.truetype(path, size)


def write(draw, xy, value, size=24, color=INK, anchor='lm'):
    draw.text(xy, value, font=font(size), fill=color, anchor=anchor)


class WorkflowIllustration:
    def frame(self, seconds):
        stage, progress = stage_at(seconds)
        index = list(TITLES).index(stage)
        canvas = Image.new('RGB', SIZE, BACKGROUND)
        draw = ImageDraw.Draw(canvas)
        write(draw, (36, 57), TITLES[stage], 34)
        write(draw, (684, 57), f'{index+1:02} / {len(STAGES):02}', 22, BLUE, 'rm')
        for i in range(len(STAGES)):
            x = 36 + i*131
            draw.rounded_rectangle((x, 438, x+123, 445), 4, BLUE if i <= index else LINE)

        if stage == 'select':
            # The focus moves down the list before the selection settles
            write(draw, (57, 136), 'Process', 21, MUTED)
            write(draw, (480, 136), 'PID', 21, MUTED, 'rm')
            write(draw, (658, 136), 'Runtime', 21, MUTED, 'rm')
            rows = [('launcher.exe', '24104', 'Proton'), ('target.exe', '24108', 'Proton'), ('explorer.exe', '23992', 'Wine')]
            y = 207 + round(76*smooth(progress*1.6))
            draw.rounded_rectangle((35, y-34, 685, y+34), 9, SURFACE, BLUE, 2)
            for i, (name, pid, runtime) in enumerate(rows):
                row = 207 + i*76
                color = INK if abs(row-y) < 34 else MUTED
                write(draw, (57, row), name, 26, color)
                write(draw, (480, row), pid, 24, color, 'rm')
                write(draw, (658, row), runtime, 24, color, 'rm')

        elif stage == 'inspect':
            for i, name in enumerate(('mod.dll', 'target.exe')):
                x = 190 + 340*i
                draw.rounded_rectangle((x-152, 139, x+152, 323), 12, SURFACE, LINE, 2)
                write(draw, (x, 191), name, 25, MUTED, 'mm')
                if progress > .12 + i*.24:
                    write(draw, (x, 265), 'x86-64', 37, AMBER if i == 0 else BLUE, 'mm')
            if progress > .51:
                write(draw, (360, 377), 'Architectures match', 24, BLUE, 'mm')

        elif stage == 'handoff':
            for x, name in [(137, 'Linux'), (584, 'Proton')]:
                draw.rounded_rectangle((x-96, 184, x+96, 301), 10, SURFACE, LINE, 2)
                write(draw, (x, 241), name, 29, BLUE, 'mm')
            draw.line((233, 242, 487, 242), LINE, 4)
            x = round(249 + 222*smooth(progress*1.35))
            draw.rounded_rectangle((x-19, 222, x+19, 262), 5, AMBER)
            draw.line((x-9, 235, x+9, 235), BACKGROUND, 3)
            draw.line((x-9, 247, x+3, 247), BACKGROUND, 3)
            write(draw, (360, 370), 'Request staged' if progress < .73 else 'Request received', 26, AMBER, 'mm')

        elif stage == 'load':
            write(draw, (44, 137), 'target.exe', 25, BLUE)
            write(draw, (675, 137), f'{142 + int(progress > .42)} modules', 23, MUTED, 'rm')
            for i, name in enumerate(('kernel32.dll', 'd3d11.dll', 'winmm.dll')):
                y = 198 + 54*i
                draw.line((43, y-28, 677, y-28), LINE, 1)
                write(draw, (60, y), name, 23, MUTED)
            if progress > .42:
                draw.rounded_rectangle((42, 339, 678, 396), 7, SURFACE)
                write(draw, (60, 367), '+ mod.dll', 25, AMBER)
        else:
            # Display the two sample paths once the comparison is complete
            for i, label in enumerate(('Expected', 'Observed')):
                y = 126 + 107*i
                write(draw, (44, y), label, 20, MUTED)
                if i == 0 or progress > .18:
                    write(draw, (44, y+45), r'C:\Example\mod.dll', 29, BLUE if i else INK)
            draw.line((44, 324, 676, 324), LINE, 2)
            if progress > .42:
                draw.line((45, 372, 56, 383, 77, 357), AMBER, 5)
                write(draw, (102, 370), 'Path matches', 27, AMBER)
        return canvas
