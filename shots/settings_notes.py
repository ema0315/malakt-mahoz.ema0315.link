import json
import os
import pathlib
import sys

from PIL import Image, ImageFont

sys.path.insert(0, os.path.join(os.environ["MALAKT_REPO"], "scripts"))
import annotate  # noqa: E402

# name: raw shot, crop, (box, label, number), mosaics. All in screenshot pixels
SPECS = {
    "ai-bot-edit": ("bot", (735, 625, 1205, 1021), [
        ((896, 635, 962, 70), 'Name'),
        ((759, 766, 1152, 350), 'Instructions'),
        ((759, 1195, 1043, 188), 'Icon and color'),
        ((759, 1439, 880, 53), "The bot's AI"),
        ((759, 1569, 189, 72), 'Daily check-in'),
    ], []),
    "ai-chat": ("chat", (1172, 117, 948, 1383), [
        ((1518, 136, 256, 80), 'Click to choose a bot'),
        ((1519, 589, 255, 52), 'Opens the settings'),
        ((1203, 1414, 737, 55), 'Service and model'),
    ], []),
    "ai-check-in": ("checkin", (742, 731, 647, 520), [
        ((770, 744, 253, 49), 'Never: no check-in'),
        ((770, 797, 253, 452), 'Checks in daily at this time'),
    ], []),
    "backlog-form": ("backlog-sync", (512, 463, 1098, 575), [
        ((812, 587, 763, 56), 'Method is "Sync"'),
        ((812, 658, 763, 161), 'Server and API key'),
    ], []),
    "caldav-add": ("add", (512, 224, 1098, 1054), [
        ((541, 366, 1036, 291), 'CalDAV accounts'),
        ((541, 721, 1036, 506), 'Other services'),
    ], []),
    "caldav-form": ("fastmail", (512, 498, 1098, 505), [
        ((812, 623, 763, 160), 'Username and password'),
        ((1454, 895, 122, 74), 'Enter for Next'),
    ], []),
    "clickup-form": ("clickup-sync", (512, 507, 1098, 487), [
        ((812, 632, 763, 55), 'Method is "Sync"'),
        ((812, 703, 763, 72), 'ClickUp personal token'),
    ], []),
    "export-button": ("export", (678, 307, 1315, 303), [
        ((1792, 342, 149, 59), 'Click to export'),
    ], []),
    "import-file": ("clickup", (512, 523, 1098, 454), [
        ((812, 719, 763, 56), 'Choose the exported file'),
        ((812, 790, 763, 57), 'Choose where to import'),
    ], []),
    "lock-setting": ("sec1", (678, 307, 1315, 239), [
        ((1641, 425, 302, 70), 'Choose None or Passkey'),
    ], []),
    "mcp-access-key": ("sec1", (678, 596, 1315, 339), [
        ((730, 819, 359, 74), 'Issue an access key'),
    ], []),
    "mcp-http": ("sec2", (678, 761, 1315, 172), [
        ((1777, 781, 164, 56), 'Opens over HTTP'),
        ((718, 877, 192, 52), 'Stopped or listening'),
    ], []),
    "mcp-keyless": ("sec2", (678, 384, 1315, 332), [
        ((730, 463, 1211, 141), 'Rules for keyless access'),
    ], []),
    "notices-done": ("notif2", (678, 610, 1315, 778), [
        ((1791, 744, 151, 47), 'Turn on or off'),
        ((1386, 866, 555, 74), 'When to notify'),
        ((1605, 1008, 274, 66), 'Role of who completed it'),
        ((1325, 1143, 553, 72), 'Assignees to notify about'),
        ((1325, 1285, 553, 72), 'Workspaces to notify about'),
    ], []),
    "notices-due": ("notif", (678, 419, 1315, 739), [
        ((726, 496, 1189, 212), 'Due dates with a time\nPick any number'),
        ((726, 843, 1122, 70), 'Due dates without a time'),
        ((726, 1053, 1039, 71), 'Alert time without a time'),
    ], []),
    "notion-form": ("notion-sync", (512, 507, 1098, 487), [
        ((812, 632, 763, 55), 'Method is "Sync"'),
        ((812, 703, 763, 72), 'Notion secret'),
    ], []),
    "plugins-approve": ("plug2", (512, 340, 1098, 821), [
        ((543, 554, 858, 48), 'Permissions'),
        ((543, 622, 1036, 128), 'Command places'),
        ((543, 757, 660, 188), 'Field, column and tool'),
        ((1368, 1053, 207, 74), 'Click to enable'),
    ], []),
    "plugins-settings": ("plug1", (678, 731, 1315, 536), [
        ((1768, 766, 158, 50), 'On and off switch'),
        ((730, 1176, 269, 73), 'Add a folder'),
    ], []),
    "plugins-task-menu": ("taskmenu", (64, 938, 1303, 495), [
        ((970, 1287, 368, 54), 'Plugin command'),
    ], [(159, 965, 225, 38)]),
}


def stitch(raw):
    top, bottom = (Image.open(pathlib.Path(raw) / f"{n}.png").convert("RGB") for n in ("bot-top", "bot-bottom"))
    out = Image.new("RGB", (top.width, 1388 + 260))
    out.paste(top.crop((0, 0, top.width, 1388)), (0, 0))
    out.paste(bottom.crop((0, 996, top.width, 1256)), (0, 1388))
    out.save(pathlib.Path(raw) / "bot.png")


def main(raw, dest):
    stitch(raw)
    font = ImageFont.truetype(str(annotate.FONT), 36)
    for name, (src, (cx, cy, cw, ch), calls, mosaics) in SPECS.items():
        im = Image.open(pathlib.Path(raw) / f"{src}.png").convert("RGB")
        for x, y, w, h in mosaics:
            part = im.crop((x, y, x + w, y + h)).resize((w // 14, h // 14), Image.BOX)
            im.paste(part.resize((w, h), Image.NEAREST), (x, y))
        side = 140 + round(max(font.getlength(line) for c in calls for line in c[1].split("\n")))
        items = []
        for (x, y, w, h), text, *_ in calls:
            mid, edge = y + h // 2, cx + cw
            items += [{"box": [x, y, w, h]}, {"arrow": [[edge + 70, mid], [x + w + 8, mid]]},
                      {"label": [edge + 80, mid - 31 - 24 * text.count("\n")], "text": f" {text} "}]
        path = pathlib.Path(raw) / f"{name}-crop.png"
        im.save(path)
        plan = path.with_suffix(".json")
        plan.write_text(json.dumps({"font": 36, "line": 8, "width": 4000, "crop": [cx, cy, cw, ch],
                                    "pad": [0, 0, side, 0], "items": items}), encoding="utf-8")
        annotate.main(str(path), str(plan), str(pathlib.Path(dest) / f"{name}-2x.webp"))


main(sys.argv[1], sys.argv[2])
