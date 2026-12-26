import json
import os
import pathlib
import sys

from PIL import Image

sys.path.insert(0, os.path.join(os.environ["MALAKT_REPO"], "scripts"))
import annotate  # noqa: E402


def box(x, y, w, h):
    return {"box": [x, y, w, h]}


def arrow(x1, y1, x2, y2):
    return {"arrow": [[x1, y1], [x2, y2]]}


def label(x, y, text, n=None):
    return {"label": [x, y], "text": f" {text} ", **({} if n is None else {"n": n})}


SPECS = {
    "repeat-menu": {"crop": [1040, 488, 1040, 556], "pad": [0, 0, 160, 0], "items": [
        box(1325, 571, 216, 69), box(1327, 636, 293, 404),
        arrow(1690, 605, 1548, 605), label(1700, 574, "「繰り返し」を押す", 1),
        arrow(1760, 800, 1628, 800), label(1770, 769, "一覧から選ぶ", 2),
    ]},
    "repeat-next": {"crop": [1040, 489, 1040, 156], "pad": [0, 0, 0, 152], "items": [
        box(1325, 571, 257, 69), box(1587, 571, 175, 69),
        arrow(1400, 714, 1436, 651), label(1245, 721, "繰り返しを変える"),
        arrow(1785, 721, 1695, 647), label(1705, 721, "次の回を作る日"),
    ]},
    "routine-workspace": {"crop": [120, 700, 600, 720], "pad": [0, 0, 680, 0], "items": [
        box(262, 1058, 412, 64),
        arrow(800, 1090, 688, 1090), label(805, 1059, "このワークスペースのルーティン"),
    ]},
    "schedule-menu": {"crop": [120, 700, 600, 720], "pad": [0, 0, 400, 0], "items": [
        box(262, 1119, 412, 64),
        arrow(800, 1151, 688, 1151), label(805, 1120, "定時タスク", 1),
    ]},
    "schedule-place": {"crop": [686, 278, 1300, 282], "pad": [0, 0, 0, 178], "items": [
        box(723, 439, 566, 83), box(1881, 449, 62, 62),
        arrow(781, 623, 816, 533), label(706, 633, "場所はワークスペースか未所属", 1),
        arrow(1881, 623, 1903, 523), label(1500, 633, "新規定時タスク", 2),
    ]},
    "schedule-form": {"crop": [724, 533, 1224, 856], "pad": [0, 0, 636, 0], "items": [
        box(990, 629, 615, 65), box(991, 1244, 565, 67),
        arrow(1975, 661, 1618, 661), label(1990, 630, "毎日・毎週・毎月を選ぶ"),
        arrow(1975, 1277, 1570, 1277), label(1990, 1246, "予想工数を入力"),
    ]},
    "routine-editor": {"crop": [686, 278, 1300, 760], "pad": [0, 0, 620, 0], "items": [
        box(1881, 449, 62, 62), box(1696, 550, 222, 62), box(990, 858, 928, 115),
        arrow(2070, 480, 1955, 480), label(2080, 449, "新しいルーティン"),
        arrow(2070, 581, 1928, 581), label(2080, 550, "有効・停止、今すぐ実行、削除"),
        arrow(2070, 915, 1928, 915), label(2080, 884, "指示を書く"),
    ]},
    "redmine-form": {"crop": [512, 462, 1098, 576], "pad": [0, 0, 502, 0], "items": [
        box(806, 582, 776, 68), box(806, 653, 776, 172),
        arrow(1650, 616, 1592, 616), label(1660, 585, "方法は「同期する」"),
        arrow(1650, 739, 1592, 739), label(1660, 708, "サーバーと API キー"),
    ]},
    "slack-form": {"crop": [512, 506, 1098, 488], "pad": [0, 0, 502, 0], "items": [
        box(806, 626, 776, 68), box(806, 696, 776, 84),
        arrow(1650, 660, 1592, 660), label(1660, 629, "方法は「同期する」"),
        arrow(1650, 738, 1592, 738), label(1660, 707, "Slack リストの URL"),
    ]},
}

SPECS_EN = {
    "repeat-menu": {"crop": [1040, 488, 1040, 556], "pad": [0, 0, 220, 0], "items": [
        box(1327, 574, 232, 63), box(1327, 638, 397, 400),
        arrow(1720, 605, 1562, 605), label(1730, 574, "Click Repeat", 1),
        arrow(1850, 800, 1728, 800), label(1860, 769, "Pick from the list", 2),
    ]},
    "repeat-next": {"crop": [1040, 489, 1040, 156], "pad": [0, 0, 0, 152], "items": [
        box(1325, 574, 383, 60), box(1712, 574, 196, 60),
        arrow(1440, 714, 1476, 640), label(1280, 721, "Change the repeat"),
        arrow(1830, 721, 1805, 640), label(1700, 721, "Next task date"),
    ]},
    "routine-workspace": {"crop": [120, 700, 600, 720], "pad": [0, 0, 680, 0], "items": [
        box(262, 1060, 338, 62),
        arrow(800, 1090, 608, 1090), label(805, 1059, "Routines for this workspace"),
    ]},
    "schedule-menu": {"crop": [120, 700, 600, 720], "pad": [0, 0, 500, 0], "items": [
        box(262, 1122, 338, 60),
        arrow(800, 1151, 608, 1151), label(805, 1120, "Scheduled tasks", 1),
    ]},
    "schedule-place": {"crop": [686, 278, 1300, 282], "pad": [0, 0, 0, 178], "items": [
        box(723, 439, 566, 83), box(1881, 449, 62, 62),
        arrow(781, 623, 816, 533), label(706, 633, "A workspace or no workspace", 1),
        arrow(1881, 623, 1903, 523), label(1500, 633, "New scheduled task", 2),
    ]},
    "schedule-form": {"crop": [724, 533, 1224, 856], "pad": [0, 0, 636, 0], "items": [
        box(990, 629, 748, 65), box(991, 1244, 565, 67),
        arrow(1975, 661, 1750, 661), label(1990, 630, "Daily, weekly or monthly"),
        arrow(1975, 1277, 1570, 1277), label(1990, 1246, "Enter the estimate"),
    ]},
    "routine-editor": {"crop": [686, 278, 1300, 760], "pad": [0, 0, 620, 0], "items": [
        box(1881, 449, 62, 62), box(1640, 550, 276, 62), box(992, 860, 925, 114),
        arrow(2070, 480, 1955, 480), label(2080, 449, "New routine"),
        arrow(2070, 581, 1928, 581), label(2080, 550, "Enabled, run now, delete"),
        arrow(2070, 915, 1928, 915), label(2080, 884, "Write the instructions"),
    ]},
    "redmine-form": {"crop": [512, 462, 1098, 576], "pad": [0, 0, 502, 0], "items": [
        box(806, 582, 776, 68), box(806, 653, 776, 172),
        arrow(1650, 616, 1592, 616), label(1660, 585, "Method: Sync"),
        arrow(1650, 739, 1592, 739), label(1660, 708, "Server and API key"),
    ]},
    "slack-form": {"crop": [512, 506, 1098, 488], "pad": [0, 0, 502, 0], "items": [
        box(806, 626, 776, 68), box(806, 696, 776, 84),
        arrow(1650, 660, 1592, 660), label(1660, 629, "Method: Sync"),
        arrow(1650, 738, 1592, 738), label(1660, 707, "Slack list URL"),
    ]},
}

MOSAICS = {
    "redmine-form": [(834, 678, 165, 40)],
    "slack-form": [(952, 723, 142, 40), (1313, 723, 128, 40)],
}


MOSAICS_EN = {
    **MOSAICS,
    "routine-workspace": [(204, 732, 164, 36), (232, 820, 28, 36), (232, 910, 28, 36), (204, 1000, 56, 36)],
    "schedule-menu": [(204, 732, 164, 36), (232, 820, 28, 36), (232, 910, 28, 36), (204, 1000, 56, 36)],
    "schedule-form": [(806, 562, 162, 40)],
    "routine-editor": [(806, 562, 122, 40), (1012, 874, 456, 40)],
}


def main(raw, dest, lang):
    specs, mosaics = {"ja": (SPECS, MOSAICS), "en": (SPECS_EN, MOSAICS_EN)}[lang]
    for name, spec in specs.items():
        src = pathlib.Path(raw) / f"{name}.png"
        if name in mosaics:
            im = Image.open(src).convert("RGB")
            for x, y, w, h in mosaics[name]:
                part = im.crop((x, y, x + w, y + h)).resize((w // 14, h // 14), Image.BOX)
                im.paste(part.resize((w, h), Image.NEAREST), (x, y))
            src = src.with_name(f"{name}-mosaic.png")
            im.save(src)
        plan = src.with_suffix(".json")
        plan.write_text(json.dumps({"font": 36, "line": 8, "width": 4000, **spec}), encoding="utf-8")
        annotate.main(str(src), str(plan), str(pathlib.Path(dest) / f"{name}-2x.webp"))


if __name__ == "__main__":
    main(*sys.argv[1:4])
