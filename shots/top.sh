#!/bin/bash
# usage: MALAKT_BIN=<app> bash shots/top.sh ja|en
# needs: Xvfb openbox xdotool imagemagick dbus-daemon, python3 with Pillow, free port 8765
set -eu
lang=$1
repo=$(cd "$(dirname "$0")/.." && pwd)
case $lang in
  ja) dest=$repo/content/ja/docs/images stats=1724 ;;
  en) dest=$repo/content/docs/images stats=1744 ;;
  *) echo "ja or en" >&2; exit 1 ;;
esac
tmp=$(mktemp -d)
export HOME=$tmp/home DISPLAY=:${SHOT_DISPLAY:-97} MALAKT_MAHOZ_DB=$tmp/data.sqlite3 MALAKT_BIN=$(realpath "$MALAKT_BIN")
mkdir -p "$HOME/.config/openbox" "$tmp/out" "$dest"
sed 's#</applications>#<application class="*"><decor>no</decor></application></applications>#' /etc/xdg/openbox/rc.xml > "$HOME/.config/openbox/rc.xml"
echo "PS1='\$ '" > "$HOME/.bashrc"
[ "$lang" = ja ] && export LANG=ja_JP.UTF-8 || export LANG=en_US.UTF-8
Xvfb "$DISPLAY" -screen 0 1920x1080x24 >/dev/null 2>&1 & xpid=$!
sleep 1
openbox >/dev/null 2>&1 & wpid=$!
dbus=$(dbus-daemon --session --fork --print-address=1 --print-pid=1)
export DBUS_SESSION_BUS_ADDRESS=$(echo "$dbus" | head -1)
dpid=$(echo "$dbus" | tail -1)
apid=
python3 "$repo/shots/serve.py" "$lang" >"$tmp/serve.log" 2>&1 & spid=$!
trap 'kill $apid $spid $wpid $xpid $dpid 2>/dev/null || true' EXIT

window() { xdotool search --onlyvisible --name . | tail -1; }
start() {
  "$MALAKT_BIN" >>"$tmp/app.log" 2>&1 & apid=$!
  sleep 10
  xdotool windowmove "$(window)" 0 0 windowsize "$(window)" 1920 1080
  sleep 3
}
restart() {
  kill $apid; wait $apid 2>/dev/null || true; sleep 1
  python3 -c "import sqlite3,sys;d=sqlite3.connect(sys.argv[1]);d.execute(\"delete from settings where key='session.windows'\");d.commit()" "$MALAKT_MAHOZ_DB"
  start
}
k() { xdotool mousemove "$1" "$2" click "${3:-1}"; sleep "${4:-1.5}"; }
esc() { xdotool key Escape; sleep 1; }
snap() { xdotool mousemove 1918 1078; sleep 1; import -window root "$tmp/out/$1.png"; }
light() { k 1692 28 1 2; }
dark() { k 1720 28 1 3; }
both() { snap "$1-light"; dark; snap "$1-dark"; light; }
theme() { k 1898 28; k "$1" "$2"; k 1728 138 1 2; }

start
k 1352 334
python3 "$repo/shots/seed.py" "$lang"
sleep 3
restart

theme 505 315
k 1898 28; snap settings-light; k 1728 138
dark; k 1898 28 1 2; snap settings-dark; k 1728 138 1 2; light
theme 1048 315; k 101 92; both home
theme 572 432; k 600 167 1 3; snap detail-light; dark; snap detail-dark; light
k 1428 556 1 2; snap date-light; esc
dark; k 1428 556 1 2; snap date-dark; esc; light
k 1878 88
theme 731 315; k 105 232 1 2; both list
theme 505 315; k 101 370; k $stats 101 1 3; snap stats-light; esc; dark; k $stats 101 1 3; snap stats-dark; esc; light
k 101 92; k 1778 28 1 3; k 1454 166 1 2; both panes

restart
k 133 598 1 3; k 1886 936 1 1; k 1844 86; k 1752 160 1 3; both ai
k 1890 86 1 2

k 700 29 3; k 790 78; k 986 108 1 4
pomodoro=$(window)
xdotool windowsize "$pomodoro" 425 550; sleep 2
import -window "$pomodoro" "$tmp/out/pomodoro-light.png"
xdotool windowmove "$pomodoro" 0 500; sleep 1
xdotool windowactivate "$(xdotool search --name '^Malakt Mahoz$' | tail -1)"; sleep 1
dark
import -window "$pomodoro" "$tmp/out/pomodoro-dark.png"

restart
light; k 101 92; k 101 370; k 476 452; k 1296 232 1 4; k 1758 719 1 5; k 1842 719 1 3; k 1339 83 1 2; k 1574 83
k 1600 131; xdotool type --delay 50 'http://127.0.0.1:8765/'; xdotool key Return; sleep 5
k 1465 288 1 2; k 1465 325 1 2; k 1465 362 1 3
k 1898 131 1 3; snap browser-light
dark; k 1449 131 1 4; k 1898 131 1 3; snap browser-dark

python3 - "$tmp/out" "$dest" <<'PY'
import pathlib, sys
from PIL import Image
for p in pathlib.Path(sys.argv[1]).glob("*.png"):
    Image.open(p).convert("RGB").save(pathlib.Path(sys.argv[2]) / (p.stem + ".webp"), quality=88, method=6, use_sharp_yuv=True)
PY
echo "$tmp"
