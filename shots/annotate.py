"""usage: python3 shots/annotate.py <app>/scripts/annotate.py shot.png name out.webp ja|en"""
import importlib.util
import sys

from PIL import Image, ImageDraw

SPECS = {
    "startup-setting": ([343, 150, 657, 110], [0, 0, 360, 0], [
        ("box", [888, 210, 88, 32]), ("arrow", [1014, 226], [980, 226]),
        ("label", [1014, 212], "オンにすると、ログインしたときに起動")]),
    "tickets-open": ([502, 58, 558, 120], [0, 0, 0, 0], [
        ("box", [938, 63, 40, 40]), ("arrow", [906, 133], [938, 105]),
        ("label", [772, 128], "完了チケット", 1)]),
    "tickets-dialog": ([235, 275, 595, 206], [0, 0, 280, 0], [
        ("box", [257, 369, 122, 39]), ("arrow", [846, 388], [383, 388]), ("label", [850, 374], "担当者を選ぶ", 1),
        ("box", [742, 413, 62, 43]), ("arrow", [846, 444], [808, 438]), ("label", [850, 430], "押すと発行", 2)]),
    "timing-estimate": ([652, 361, 398, 279], [0, 0, 260, 0], [
        ("box", [656, 367, 390, 34]), ("arrow", [1088, 384], [1049, 384]), ("label", [1092, 370], "書いて Enter", 1),
        ("box", [656, 431, 390, 80]), ("arrow", [1088, 471], [1049, 471]), ("label", [1092, 457], "チップで選ぶ"),
        ("box", [656, 530, 390, 56]), ("arrow", [1088, 558], [1049, 558]), ("label", [1092, 544], "単位ごとに増減"),
        ("box", [657, 601, 73, 32]), ("arrow", [1088, 617], [733, 617]), ("label", [1092, 603], "クリアで外す")]),
    "timing-basis": ([611, 367, 442, 376], [0, 0, 260, 0], [
        ("box", [613, 370, 437, 31]), ("arrow", [1092, 386], [1053, 386]), ("label", [1096, 372], "標準に合わせる"),
        ("box", [613, 409, 437, 176]), ("arrow", [1092, 497], [1053, 497]), ("label", [1096, 483], "開始の時刻を選ぶ", 1),
        ("box", [613, 592, 437, 148]), ("arrow", [1092, 666], [1053, 666]), ("label", [1096, 652], "完了の時刻を選ぶ", 2)]),
    "timing-time": ([520, 325, 520, 96], [0, 0, 270, 0], [
        ("box", [669, 371, 303, 28]), ("arrow", [1054, 378], [976, 385]), ("label", [1058, 357], "予想工数との差"),
        ("box", [669, 400, 320, 17]), ("arrow", [1054, 411], [993, 409]), ("label", [1058, 399], "予想工数に対する進み")]),
    "terminal-tools": ([587, 489, 473, 150], [0, 0, 300, 0], [
        ("box", [940, 501, 25, 27]), ("box", [969, 501, 25, 27]), ("box", [997, 501, 25, 27]),
        ("arrow", [1098, 521], [1027, 519]), ("label", [1102, 507], "別のウィンドウに切り離す"),
        ("arrow", [1098, 564], [988, 531]), ("label", [1102, 550], "チャットの場所まで広げる"),
        ("arrow", [1098, 610], [956, 532]), ("label", [1102, 596], "MCP に登録")]),
    "terminal-open": ([587, 489, 473, 212], [0, 64, 260, 0], [
        ("box", [854, 501, 26, 27]), ("box", [911, 501, 26, 27]), ("box", [739, 573, 196, 124]),
        ("arrow", [808, 462], [856, 498]), ("label", [650, 434], "新しいターミナル", 1),
        ("arrow", [944, 462], [928, 498]), ("label", [908, 434], "シェルを選ぶ", 2),
        ("arrow", [1088, 635], [939, 635]), ("label", [1092, 621], "印の付いたシェルで開く")]),
}


SPECS_EN = {
    "startup-setting": ([343, 150, 657, 110], [0, 0, 360, 0], [
        ("box", [890, 209, 88, 32]), ("arrow", [1014, 225], [982, 225]),
        ("label", [1014, 211], "Turn on to open at login")]),
    "tickets-open": ([502, 58, 558, 120], [0, 0, 0, 0], [
        ("box", [938, 63, 40, 40]), ("arrow", [906, 133], [938, 105]),
        ("label", [800, 128], "Completion ticket", 1)]),
    "tickets-dialog": ([235, 275, 595, 206], [0, 0, 280, 0], [
        ("box", [258, 370, 94, 37]), ("arrow", [846, 388], [355, 388]), ("label", [850, 374], "Choose an assignee", 1),
        ("box", [735, 414, 68, 41]), ("arrow", [846, 444], [807, 438]), ("label", [850, 430], "Click to issue", 2)]),
    "timing-estimate": ([652, 361, 398, 279], [0, 0, 260, 0], [
        ("box", [656, 367, 390, 34]), ("arrow", [1088, 384], [1049, 384]), ("label", [1092, 370], "Type and press Enter", 1),
        ("box", [656, 431, 390, 80]), ("arrow", [1088, 471], [1049, 471]), ("label", [1092, 457], "Pick a chip"),
        ("box", [656, 530, 390, 56]), ("arrow", [1088, 558], [1049, 558]), ("label", [1092, 544], "Step each unit"),
        ("box", [657, 601, 69, 32]), ("arrow", [1088, 617], [729, 617]), ("label", [1092, 603], "Clear to remove")]),
    "timing-basis": ([665, 367, 364, 376], [0, 0, 270, 0], [
        ("box", [669, 370, 355, 31]), ("arrow", [1068, 386], [1027, 386]), ("label", [1072, 372], "Use the default"),
        ("box", [669, 409, 355, 176]), ("arrow", [1068, 497], [1027, 497]), ("label", [1072, 483], "Choose the start", 1),
        ("box", [669, 592, 355, 148]), ("arrow", [1068, 666], [1027, 666]), ("label", [1072, 652], "Choose the end", 2)]),
    "timing-time": ([520, 355, 520, 96], [0, 0, 270, 0], [
        ("box", [669, 402, 322, 28]), ("arrow", [1054, 408], [995, 416]), ("label", [1058, 382], "Difference from estimate"),
        ("box", [671, 431, 316, 16]), ("arrow", [1054, 442], [991, 439]), ("label", [1058, 436], "Progress against estimate")]),
    "terminal-tools": ([587, 489, 473, 150], [0, 0, 300, 0], [
        ("box", [940, 501, 25, 27]), ("box", [969, 501, 25, 27]), ("box", [997, 501, 25, 27]),
        ("arrow", [1098, 521], [1027, 519]), ("label", [1102, 507], "Open in a separate window"),
        ("arrow", [1098, 564], [988, 531]), ("label", [1102, 550], "Expand over chat"),
        ("arrow", [1098, 610], [956, 532]), ("label", [1102, 596], "Register with MCP")]),
    "terminal-open": ([587, 489, 473, 212], [0, 64, 260, 0], [
        ("box", [854, 501, 26, 27]), ("box", [911, 501, 26, 27]), ("box", [764, 573, 172, 124]),
        ("arrow", [808, 462], [856, 498]), ("label", [650, 434], "New terminal", 1),
        ("arrow", [944, 462], [928, 498]), ("label", [908, 434], "Select shell", 2),
        ("arrow", [1088, 635], [939, 635]), ("label", [1092, 621], "The checked shell opens")]),
}

TAB = (636, 505, 138, 21)
MOSAICS_EN = {
    "terminal-tools": [TAB],
    "terminal-open": [TAB],
    "tickets-open": [(518, 139, 203, 28)],
    "tickets-dialog": [(760, 264, 72, 22)],
}


def main(lib, src, name, out, lang):
    spec = importlib.util.spec_from_file_location("app_annotate", lib)
    a = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(a)
    a.SS = 4
    (x, y, w, h), (left, top, right, bottom), items = {"ja": SPECS, "en": SPECS_EN}[lang][name]
    ox, oy = x - left, y - top
    img = Image.new("RGB", ((w + left + right) * 2, (h + top + bottom) * 2), a.PAD)
    shot = Image.open(src).convert("RGB")
    for mx, my, mw, mh in MOSAICS_EN.get(name, []) if lang == "en" else []:
        area = (mx * 2, my * 2, (mx + mw) * 2, (my + mh) * 2)
        small = shot.crop(area).resize((mw * 2 // 14, mh * 2 // 14), Image.BOX)
        shot.paste(small.resize((mw * 2, mh * 2), Image.NEAREST), area[:2])
    img.paste(shot.crop((x * 2, y * 2, (x + w) * 2, (y + h) * 2)), (left * 2, top * 2))
    over = Image.new("RGBA", (img.width * 2, img.height * 2), (0, 0, 0, 0))
    d = ImageDraw.Draw(over)

    def m(p):
        return [p[0] - ox, p[1] - oy]

    for kind, *v in items:
        if kind == "box":
            bx, by = m(v[0][:2])
            d.rounded_rectangle(a.s([bx, by, bx + v[0][2], by + v[0][3]]), radius=8 * a.SS, outline=a.RED, width=4 * a.SS)
        elif kind == "arrow":
            a.arrow(d, m(v[0]), m(v[1]), 4)
        else:
            a.label(d, m(v[0]), v[1], v[2] if len(v) > 2 else None, 18, over.size)
    over = over.resize(img.size, Image.LANCZOS)
    Image.alpha_composite(img.convert("RGBA"), over).convert("RGB").save(out, "WEBP", quality=88, method=6, use_sharp_yuv=True)


if __name__ == "__main__":
    main(*sys.argv[1:])
