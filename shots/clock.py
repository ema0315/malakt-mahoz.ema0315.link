"""usage: MALAKT_REPO=<app repository> python3 shots/clock.py <raw shots> <dest>"""
import json
import pathlib
import sys

from PIL import Image

from notes import annotate, arrow, box, label

SPECS = {
    "pomodoro-open": {"crop": [300, 0, 1800, 716], "pad": [0, 0, 0, 0], "items": [
        box(810, 130, 486, 58), box(1322, 188, 342, 60),
        arrow(752, 58, 812, 58), label(320, 30, "Right-click the top bar", 1),
        arrow(735, 158, 798, 158), label(385, 130, "New window", 2),
        arrow(1780, 218, 1682, 218), label(1795, 190, "Pomodoro", 3),
    ]},
    "timer-open": {"crop": [300, 0, 1800, 700], "pad": [0, 0, 0, 0], "items": [
        box(810, 130, 486, 58), box(1322, 250, 342, 60),
        arrow(752, 58, 812, 58), label(320, 30, "Right-click the top bar", 1),
        arrow(735, 158, 798, 158), label(385, 130, "New window", 2),
        arrow(1780, 280, 1682, 280), label(1795, 252, "Timer", 3),
    ]},
    "pomodoro-window": {"pad": [0, 0, 650, 0], "items": [
        box(262, 352, 326, 236), box(318, 856, 214, 52), box(390, 934, 70, 70), box(497, 942, 48, 52),
        arrow(890, 468, 602, 468), label(905, 444, "Work time left"),
        arrow(890, 881, 546, 881), label(905, 854, "Pick a task", 1),
        arrow(890, 969, 560, 969), label(905, 945, "Next step"),
        arrow(890, 1060, 462, 1000), label(905, 1034, "Press to start", 2),
    ]},
    "pomodoro-settings": {"pad": [0, 0, 650, 0], "items": [
        box(584, 110, 244, 60), box(742, 454, 92, 60), box(24, 648, 386, 64), box(24, 816, 386, 64),
        arrow(930, 138, 836, 138), label(942, 112, "Change the length"),
        arrow(930, 486, 844, 486), label(942, 458, "Start breaks automatically"),
        arrow(930, 680, 422, 680), label(942, 653, "Music when work starts"),
        arrow(930, 848, 422, 848), label(942, 821, "Music when a break starts"),
    ]},
    "timer-window": {"pad": [0, 0, 650, 0], "items": [
        box(708, 10, 140, 58), box(262, 462, 328, 118), box(62, 908, 732, 76), box(283, 998, 286, 82),
        arrow(920, 115, 820, 70), label(902, 122, "Left: countdown\nRight: stopwatch"),
        arrow(890, 521, 602, 521), label(905, 494, "Click to edit"),
        arrow(890, 880, 806, 924), label(905, 852, "Preset lengths"),
        arrow(890, 1040, 582, 1040), label(905, 992, "Left to right:\nreset, start, add 1 min"),
    ]},
}

ROWS = [(80, 310, 330, 52), (80, 460, 330, 52), (80, 610, 330, 52)]
MOSAICS = {"pomodoro-open": ROWS, "timer-open": ROWS}
PLAIN = ["pomodoro-faces", "timer-faces"]


def main(raw, dest):
    for name, spec in SPECS.items():
        src = pathlib.Path(raw) / f"{name}.png"
        if name in MOSAICS:
            im = Image.open(src).convert("RGB")
            for x, y, w, h in MOSAICS[name]:
                part = im.crop((x, y, x + w, y + h)).resize((w // 14, h // 14), Image.BOX)
                im.paste(part.resize((w, h), Image.NEAREST), (x, y))
            src = src.with_name(f"{name}-mosaic.png")
            im.save(src)
        plan = src.with_suffix(".json")
        plan.write_text(json.dumps({"font": 36, "line": 8, "width": 4000, **spec}), encoding="utf-8")
        annotate.main(str(src), str(plan), str(pathlib.Path(dest) / f"{name}-2x.webp"))
    for name in PLAIN:
        im = Image.open(pathlib.Path(raw) / f"{name}.png").convert("RGB")
        im.save(pathlib.Path(dest) / f"{name}-2x.webp", "WEBP", quality=88, method=6, use_sharp_yuv=True)


main(*sys.argv[1:3])
