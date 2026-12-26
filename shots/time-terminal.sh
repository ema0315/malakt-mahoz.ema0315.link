#!/bin/bash
# usage: MALAKT_BIN=<app> MALAKT_ANNOTATE=<app repo>/scripts/annotate.py bash shots/time-terminal.sh ja|en
# needs: Xvfb openbox xdotool imagemagick dbus-daemon tmux, python3 with Pillow
set -eu
repo=$(cd "$(dirname "$0")/.." && pwd)
lang=${1:-}
case $lang in
  ja) dest=$repo/content/ja/docs/images; locale=ja_JP.UTF-8; title=吾輩は猫である; estimate=1時間30分 ;;
  en) dest=$repo/content/docs/images; locale=en_US.UTF-8; title="r8vq2kzm tn4wd"; estimate="1h 30m" ;;
  *) echo "ja or en" >&2; exit 1 ;;
esac
tmp=$(mktemp -d)
export HOME=$tmp/home DISPLAY=:${SHOT_DISPLAY:-96} MALAKT_MAHOZ_DB=$tmp/data.sqlite3 MALAKT_BIN=$(realpath "$MALAKT_BIN")
export LANG=$locale SHELL=/bin/bash GPUI_X11_SCALE_FACTOR=2
mkdir -p "$HOME/.config/openbox" "$tmp/out"
sed 's#</applications>#<application class="*"><decor>no</decor></application></applications>#' /etc/xdg/openbox/rc.xml > "$HOME/.config/openbox/rc.xml"
echo "PS1='\$ '" > "$HOME/.bashrc"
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
c() { xdotool mousemove $(($1 * 2)) $(($2 * 2)) click 1; sleep "${3:-1.5}"; }
esc() { xdotool key Escape; sleep 1; }
scroll() { xdotool mousemove 1560 1000 click --repeat "$2" --delay 100 "$1"; sleep 2; }
snap() { import -window root -crop 2120x1500+0+0 +repage "$tmp/out/$1.png"; }

start
c 902 582
python3 "$repo/shots/seed.py" "$lang"
sleep 3
restart

c 160 167; snap tickets-open
c 958 83; snap tickets-dialog; c 786 314
scroll 5 5
c 697 342; snap timing-estimate; esc
c 881 385; snap timing-basis; esc

TITLE=$title ESTIMATE=$estimate python3 - <<'PY'
import json, os, sqlite3, subprocess, time
db = os.environ["MALAKT_MAHOZ_DB"]
task = sqlite3.connect(db).execute("select id from tasks where title=? and completed_at is null", (os.environ["TITLE"],)).fetchone()[0]
subprocess.run([os.environ["MALAKT_BIN"], "call", "update_task", json.dumps({"id": task, "estimate": os.environ["ESTIMATE"]})], check=True, capture_output=True)
d = sqlite3.connect(db)
d.execute("update tasks set created_at=? where id=?", (int(time.time() * 1000) - 18 * 60000 - 20000, task))
d.commit()
PY
restart
c 160 167; scroll 5 5; xdotool mousemove 10 1490; sleep 1; snap timing-time
c 1029 83; c 1037 28 2; c 103 438 2; snap startup-setting; c 996 72
c 160 167; scroll 4 10
c 556 232 4; snap terminal-tools
c 923 514; snap terminal-open

for p in "$tmp"/out/*.png; do
  n=$(basename "$p" .png)
  python3 "$repo/shots/annotate.py" "$MALAKT_ANNOTATE" "$p" "$n" "$dest/$n-2x.webp" "$lang"
done
echo "$tmp"
