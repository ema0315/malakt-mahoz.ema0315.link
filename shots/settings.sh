#!/bin/bash
# usage: MALAKT_BIN=<app> MALAKT_REPO=<app repository> bash shots/settings.sh en
# needs: Xvfb openbox xdotool imagemagick dbus-daemon, python3 with Pillow, an app built with MALAKT_ENGLISH=1
set -eu
lang=${1:-}
[ "$lang" = en ] || { echo "en only" >&2; exit 1; }
repo=$(cd "$(dirname "$0")/.." && pwd)
dest=$repo/content/docs/images
tmp=/tmp/malakt-shot
mkdir "$tmp" || { echo "remove $tmp first" >&2; exit 1; }
export HOME=$tmp/home DISPLAY=:${SHOT_DISPLAY:-96} MALAKT_MAHOZ_DB=$tmp/data.sqlite3 MALAKT_BIN=$(realpath "$MALAKT_BIN")
export LANG=en_US.UTF-8 SHELL=/bin/bash GPUI_X11_SCALE_FACTOR=2 WAYLAND_DISPLAY=
plugin=$HOME/.malakt-mahoz/plugins/task-markdown
mkdir -p "$HOME/.config/openbox" "$plugin" "$tmp/out"
sed 's#</applications>#<application class="*"><decor>no</decor></application></applications>#' /etc/xdg/openbox/rc.xml > "$HOME/.config/openbox/rc.xml"
cp "$MALAKT_REPO"/examples/plugins/task-markdown/plugin.{toml,wasm} "$plugin/"
python3 - "$plugin/plugin.toml" <<'PY'
import pathlib, sys
p = pathlib.Path(sys.argv[1])
s = p.read_text(encoding="utf-8")
for ja, en in [
    ("未完了のタスクを Markdown でコピー", "Copy open tasks as Markdown"),
    ("タスクとサブタスクを Markdown のチェックリストにしてコピーする", "Copy a task and its subtasks as a Markdown checklist"),
    ("Markdown でコピー", "Copy as Markdown"),
    ("期限を付ける", "Add due dates"),
    ("見出し", "Heading"),
    ("進み具合の印", "Progress marks"),
    ("サブタスクの進み具合", "Subtask progress"),
    ('"サブタスク"', '"Subtasks"'),
    ("タスクとサブタスクを Markdown のチェックリストにする。結果の markdown がチェックリスト", "Turn a task and its subtasks into a Markdown checklist"),
    ("タスクの ID", "Task ID"),
]:
    s = s.replace(ja, en)
p.write_text(s, encoding="utf-8")
PY

Xvfb "$DISPLAY" -screen 0 3200x2000x24 >/dev/null 2>&1 & xpid=$!
sleep 1
openbox >/dev/null 2>&1 & wpid=$!
dbus=$(dbus-daemon --session --fork --print-address=1 --print-pid=1)
export DBUS_SESSION_BUS_ADDRESS=$(echo "$dbus" | head -1)
dpid=$(echo "$dbus" | tail -1)
apid=
trap 'kill $apid $wpid $xpid $dpid 2>/dev/null || true' EXIT

window() { xdotool search --onlyvisible --name . | tail -1; }
start() {
  "$MALAKT_BIN" >>"$tmp/app.log" 2>&1 & apid=$!
  sleep 8
  xdotool windowmove "$(window)" 0 0 windowsize "$(window)" 2120 1500
  sleep 3
}
restart() {
  kill $apid; wait $apid 2>/dev/null || true; sleep 1
  python3 -c "import sqlite3,sys;d=sqlite3.connect(sys.argv[1]);d.execute(\"delete from settings where key='session.windows'\");d.commit()" "$MALAKT_MAHOZ_DB"
  start
}
k() { xdotool mousemove "$1" "$2" click "${3:-1}"; sleep "${4:-1.5}"; }
esc() { xdotool key Escape; sleep 1; }
away() { xdotool mousemove 100 1400; sleep 2; }
scroll() { xdotool mousemove 1500 1000 click --repeat "$1" --delay 100 5; sleep 2; }
snap() { sleep 0.5; import -window root -crop 2120x1500+0+0 +repage "$tmp/out/$1.png"; }
add() { k 893 683 1 3; k 682 "$1" 1 2; }

start
k 1759 1165 1 3
python3 "$repo/shots/seed.py" "$lang"
sleep 3
restart

open_settings() { restart; away; k 2075 58 1 4; }
nav_end() { xdotool mousemove 357 900 click --repeat 30 --delay 50 5; sleep 2; }

open_settings; nav_end; k 238 1106 1 2; snap sec1; scroll 6; snap sec2
k 231 1285 1 2; snap plug1
k 1884 788 1 3; snap plug2
k 1471 1090 1 3; esc; esc
k 45 58 1 2; k 285 748 1 3
k 960 1000 3 2; snap taskmenu; esc

open_settings; k 274 1237 1 3; snap notif; scroll 5; snap notif2

open_settings; k 237 877 1 2; k 210 733 1 2; snap export

open_settings; nav_end; k 344 1016 1 2
add 400; snap fastmail; esc
add 1083; snap clickup; k 1192 676; k 912 811 1 2; snap clickup-sync; esc
add 756; k 1192 676; k 912 811 1 2; snap notion-sync; esc
add 974; k 1192 632; k 912 766 1 2; snap backlog-sync; esc
k 893 683 1 3; snap add

open_settings; k 193 1147 1 2; k 848 670 1 2; away; snap bot-top
scroll 11; away; snap bot-bottom
k 852 1208 1 2; snap checkin

restart; k 1891 58 1 4; k 2054 1188 1 2; away; snap chat

python3 "$repo/shots/settings_notes.py" "$tmp/out" "$dest"
echo "$tmp"
