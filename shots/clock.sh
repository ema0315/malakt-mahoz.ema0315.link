#!/bin/bash
# usage: MALAKT_BIN=<app> MALAKT_REPO=<app repository> bash shots/clock.sh en
# needs: Xvfb openbox xdotool imagemagick dbus-daemon, python3 with Pillow
set -eu
lang=${1:-}
[ "$lang" = en ] || { echo "en only" >&2; exit 1; }
repo=$(cd "$(dirname "$0")/.." && pwd)
dest=$repo/content/docs/images
tmp=$(mktemp -d)
export HOME=$tmp/home DISPLAY=:${SHOT_DISPLAY:-94} MALAKT_MAHOZ_DB=$tmp/data.sqlite3 MALAKT_BIN=$(realpath "$MALAKT_BIN")
export LANG=en_US.UTF-8 GPUI_X11_SCALE_FACTOR=2
mkdir -p "$HOME/.config/openbox" "$tmp/out"
sed 's#</applications>#<application class="*"><decor>no</decor></application></applications>#' /etc/xdg/openbox/rc.xml > "$HOME/.config/openbox/rc.xml"
Xvfb "$DISPLAY" -screen 0 3200x2000x24 >/dev/null 2>&1 & xpid=$!
sleep 1
openbox >/dev/null 2>&1 & wpid=$!
dbus=$(dbus-daemon --session --fork --print-address=1 --print-pid=1)
export DBUS_SESSION_BUS_ADDRESS=$(echo "$dbus" | head -1)
dpid=$(echo "$dbus" | tail -1)
apid=
trap 'kill $apid $wpid $xpid $dpid 2>/dev/null || true' EXIT

window() { xdotool search --onlyvisible --name "$1" | tail -1; }
start() {
  "$MALAKT_BIN" >>"$tmp/app.log" 2>&1 & apid=$!
  sleep 8
  xdotool windowmove "$(window .)" 0 0 windowsize "$(window .)" 2120 1500
  sleep 3
}
restart() {
  kill $apid; wait $apid 2>/dev/null || true; sleep 1
  python3 -c "import sqlite3,sys;d=sqlite3.connect(sys.argv[1]);d.execute(\"delete from settings where key='session.windows'\");d.commit()" "$MALAKT_MAHOZ_DB"
  start
}
k() { xdotool mousemove "$1" "$2" click "${3:-1}"; sleep "${4:-1.5}"; }
over() { xdotool mousemove "$1" "$2"; sleep 1.5; }
esc() { xdotool key Escape; sleep 1; }
snap() { import -window root -crop "${2:-2120x1500}+0+0" +repage "$tmp/out/$1.png"; }
clock() { xdotool mousemove 2500 1900; sleep 1; import -window "$2" "$tmp/out/$1.png"; }
menu() { k 800 58 3; over 960 158; }

start
k 1804 1164
python3 "$repo/shots/seed.py" "$lang"
sleep 3
restart

menu; over 1450 218; snap pomodoro-open
over 1440 279; snap timer-open
k 1450 218 1 4
pomodoro=$(window Pomodoro)
xdotool windowmove "$pomodoro" 0 0; sleep 1
clock pomodoro-window "$pomodoro"
k 828 36; clock pomodoro-settings "$pomodoro"
k 30 36
k 780 36; over 480 210; snap pomodoro-faces 850x1100; esc
xdotool windowmove "$pomodoro" 2237 800; sleep 1
xdotool windowactivate "$(window '^Malakt Mahoz$')"; sleep 1
menu; k 1440 279 1 4
timer=$(window Timer)
xdotool windowmove "$timer" 0 0 windowsize "$timer" 850 1100; sleep 2
clock timer-window "$timer"
k 828 36; over 480 156; snap timer-faces 850x1100; esc

python3 "$repo/shots/clock.py" "$tmp/out" "$dest"
echo "$tmp"
