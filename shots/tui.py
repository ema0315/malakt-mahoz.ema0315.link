import json
import os
import re
import shutil
import sqlite3
import subprocess
import sys
import tempfile
import time
import unicodedata

from PIL import Image

os.environ.setdefault("MALAKT_BIN", "malakt")
os.environ.setdefault("MALAKT_MAHOZ_DB", "")
import seed

COLS, ROWS = 160, 45
WIDTH, HEIGHT = 1920, 1080

CHAT = {
    "ja": [
        {"k": "user", "t": "吾輩は猫である、を今日の期限で追加して"},
        {"k": "tool", "t": "タスクを追加", "s": "done"},
        {"k": "assistant", "t": "追加しました。\n\n- 吾輩は猫である\n- 期限: 今日\n\n名前はまだ無い。どこで生れたかとんと見当がつかぬ。"},
        {"k": "choices", "c": ["名前はまだ無い", "どこで生れたか"]},
    ],
    "en": [
        {"k": "user", "t": "Add r8vq2kzm tn4wd, due today"},
        {"k": "tool", "t": "Add task", "s": "done"},
        {"k": "assistant", "t": "Added.\n\n- r8vq2kzm tn4wd\n- Due: today\n\nh7xc9p lq3m z2nf6wj bk8t v4."},
        {"k": "choices", "c": ["m5dq1s xr9", "p3ky7g nw2c"]},
    ],
}

SCREEN = {
    "ja": {"all": "すべてのタスク", "home": "ホーム", "title": "未完了", "terminal": "新しいターミナル",
           "shell": ["clear", "malakt add どこで生れたか", "malakt list"]},
    "en": {"all": "All tasks", "home": "Home", "title": "Open", "terminal": "New terminal",
           "shell": ["clear", "malakt add v3hr6b sp7w", "malakt list"]},
}


def run(*args, **kwargs):
    return subprocess.run(args, check=True, capture_output=True, text=True, **kwargs).stdout


def width(c):
    if unicodedata.combining(c):
        return 0
    return 2 if unicodedata.east_asian_width(c) in "WF" else 1


def cells(line, word):
    at = line.find(word)
    while at >= 0:
        start = sum(map(width, line[:at]))
        yield start, start + sum(map(width, word))
        at = line.find(word, at + 1)


def secrets(line, lang):
    found = set(re.findall(r"\b01[0-9a-z]{24}\b", line))
    if lang == "en":
        for word in " ".join(seed.TEXT["en"] + seed.NAMES["en"]).split():
            if not any(c.isdigit() for c in word):
                continue
            if word in line:
                found.add(word)
            found.update(word[:n] for n in range(1, len(word)) if re.search(rf"(?<![0-9a-z]){word[:n]} ?…", line))
    return found


class Kitty:
    def __init__(self, tmp, env):
        self.address = f"unix:{tmp}/kitty.sock"
        options = {
            "font_family": "Noto Sans Mono CJK JP",
            "font_size": "13",
            "remember_window_size": "no",
            "initial_window_width": str(WIDTH),
            "initial_window_height": str(HEIGHT),
            "window_padding_width": "0",
            "background": "#09090b",
            "cursor_blink_interval": "0",
            "allow_remote_control": "yes",
            "linux_display_server": "x11",
            "enable_audio_bell": "no",
        }
        flags = [f for k, v in options.items() for f in ("-o", f"{k}={v}")]
        self.process = subprocess.Popen(
            ["kitty", "--config", "NONE", "--listen-on", self.address, *flags, env["MALAKT_BIN"]],
            env=env, cwd=env["HOME"],
        )
        time.sleep(5)

    def remote(self, *args):
        return run("kitty", "@", "--to", self.address, *args)

    def text(self):
        return self.remote("get-text")

    def send(self, data, wait=1.0):
        self.remote("send-text", "--", data.replace("\\", "\\\\").replace("\x1b", "\\e").replace("\r", "\\r").replace("\x02", "\\x02"))
        time.sleep(wait)

    def click(self, word, last=False, wait=1.5):
        lines = self.text().split("\n")
        found = [(a, row) for row, line in enumerate(lines) for a, _ in cells(line, word)]
        col, row = found[-1 if last else 0]
        size = json.loads(self.remote("ls"))[0]["tabs"][0]["windows"][0]
        x = int((col + 1) * WIDTH / size["columns"])
        y = int((row + 0.5) * HEIGHT / size["lines"])
        run("xdotool", "mousemove", str(x), str(y), "click", "1")
        time.sleep(wait)

    def shot(self, path, lang):
        run("xdotool", "mousemove", str(WIDTH - 1), str(HEIGHT - 1))
        time.sleep(1)
        run("import", "-window", "root", path)
        image = Image.open(path).convert("RGB")
        size = json.loads(self.remote("ls"))[0]["tabs"][0]["windows"][0]
        w, h = WIDTH // size["columns"], HEIGHT // size["lines"]
        left, top = (WIDTH - w * size["columns"]) // 2, (HEIGHT - h * size["lines"]) // 2
        for row, line in enumerate(self.text().split("\n")):
            for hidden in secrets(line, lang):
                for start, end in cells(line, hidden):
                    area = (left + start * w, top + row * h, left + end * w, top + (row + 1) * h)
                    part = image.crop(area)
                    small = part.resize((max(1, part.width // 9), 2), Image.BOX)
                    image.paste(small.resize(part.size, Image.NEAREST), area[:2])
        return image

    def close(self):
        self.process.terminate()
        self.process.wait()


def main(lang, out):
    tmp = tempfile.mkdtemp()
    home = f"{tmp}/home"
    os.makedirs(home)
    with open(f"{home}/.bashrc", "w") as f:
        f.write("PS1='$ '\n")
    binary = os.path.abspath(shutil.which(os.environ["MALAKT_BIN"]) or os.environ["MALAKT_BIN"])
    env = dict(
        os.environ,
        HOME=home,
        SHELL="/bin/bash",
        MALAKT_BIN=binary,
        MALAKT_MAHOZ_DB=f"{tmp}/data.sqlite3",
        PATH=os.path.dirname(binary) + ":" + os.environ["PATH"],
        LANG="ja_JP.UTF-8" if lang == "ja" else "en_US.UTF-8",
    )
    os.environ.update(env)
    malakt = env["MALAKT_BIN"]
    seed.BIN, seed.DB = malakt, env["MALAKT_MAHOZ_DB"]
    run(malakt, "list")
    db = sqlite3.connect(seed.DB)
    db.execute("insert or replace into settings(key, value) values('language', ?)", (lang,))
    db.commit()
    db.close()
    app = subprocess.Popen([f"{malakt}-mahoz"], env=env, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(8)
    app.terminate()
    app.wait()
    seed.main(lang)

    kitty = Kitty(tmp, env)
    os.makedirs(out, exist_ok=True)
    try:
        bot_name = "AI bot"
        kitty.click(bot_name)
        kitty.send("\x02q", 2)
        kitty.close()
        run(malakt, "stop")
        db = sqlite3.connect(seed.DB)
        bot = db.execute("select id from ai_bots order by position, id").fetchone()[0]
        chat = {"id": "c4", "bot": bot, "turns": [], "items": CHAT[lang]}
        rows = {
            "ai.chat.c4": chat,
            "ai.chats": {"current": "c4", "chats": [{"id": "c4", "bot": bot}]},
            "ai.bot.ai": {bot: {"provider": "claude", "model": "claude-opus-5-6", "effort": "high"}},
        }
        for key, value in rows.items():
            db.execute("insert or replace into settings(key, value) values(?, ?)", (key, json.dumps(value, ensure_ascii=False)))
        db.commit()
        db.close()

        kitty = Kitty(tmp, env)

        def scene(name):
            image = kitty.shot(f"{tmp}/{name}.png", lang)
            image.save(f"{out}/tui-{name}.webp", quality=88, method=6, use_sharp_yuv=True)
            print(name)

        w = SCREEN[lang]
        kitty.click(w["all"])
        kitty.send("\r", 2)
        scene("task")
        kitty.send("\x1b", 2)
        kitty.click(w["home"])
        scene("home")
        kitty.click(w["all"])
        kitty.click(w["title"])
        kitty.send("\x02v", 2)
        kitty.click(w["terminal"])
        for line in w["shell"]:
            kitty.send(line + "\r", 2)
        scene("panes")
    finally:
        kitty.close()
        subprocess.run([malakt, "stop"], env=env, capture_output=True)


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
