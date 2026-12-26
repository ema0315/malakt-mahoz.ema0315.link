#!/bin/bash
# usage: MALAKT_BIN=<app> MALAKT_REPO=<app repository> bash shots/links.sh ja|en
# needs: Xvfb openbox xdotool xclip dbus-daemon, python3 with Pillow
set -eu
lang=${1:-}
repo=$(cd "$(dirname "$0")/.." && pwd)
case $lang in
  ja) dest=$repo/content/ja/docs/images; locale=ja_JP.UTF-8; words=(吾輩は猫である 1時間30分 名前はまだ無い どこで生れたかとんと見当がつかぬ) ;;
  en) dest=$repo/content/docs/images; locale=en_US.UTF-8; words=(r8vq2kzm "1h 30m" h7xc9p "z2nf6wj bk8t v4 m5dq1s xr9") ;;
  *) echo "ja or en" >&2; exit 1 ;;
esac
tmp=$(mktemp -d)
export HOME=$tmp/home DISPLAY=:${SHOT_DISPLAY:-96} MALAKT_MAHOZ_DB=$tmp/data.sqlite3 MALAKT_BIN=$(realpath "$MALAKT_BIN")
export LANG=$locale GPUI_X11_SCALE_FACTOR=2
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

window() { xdotool search --onlyvisible --name . | tail -1; }
start() {
  "$MALAKT_BIN" >>"$tmp/app.log" 2>&1 & apid=$!
  sleep 10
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
paste() { printf '%s' "$1" | xclip -selection clipboard >/dev/null 2>&1; sleep 0.3; xdotool key ctrl+v; sleep 1; }
snap() { sleep 0.5; import -window root "$tmp/out/$1.png"; }
away() { xdotool mousemove 10 1490; sleep 1; }

start
k 1803 1163 1 3
python3 "$repo/shots/seed.py" "$lang"
sleep 3
restart

k 45 58
k 256 747 3; xdotool mousemove 358 1090; snap routine-workspace; xdotool mousemove 360 1150; snap schedule-menu; esc

k 2075 58 1 3; k 192 1147 1 3; k 248 1146 1 3; away; snap schedule-place
k 1912 480 1 3; paste "${words[0]}"; k 1272 1277; paste "${words[1]}"; away; snap schedule-form
k 248 1074 1 3; k 1912 480 1 3; paste "${words[2]}"; k 1400 915; paste "${words[3]}"; away; snap routine-editor

esc; esc
xdotool mousemove 357 900 click --repeat 30 --delay 50 5; sleep 2
k 253 1014 1 3
k 848 682 1 3; k 698 864 1 3; k 1192 632; k 936 766 1 2; paste q7xk2mvp.example; away; snap redmine-form
k 1547 531
k 848 682 1 2; k 672 1192 1 2; k 1192 677; k 936 811 1 2; paste https://h3nw9td.example/lists/b5rz8kc; away; snap slack-form
k 1547 575; esc

k 45 58; k 300 335 1 2
xdotool mousemove 2000 1100 click --repeat 4 --delay 100 5; sleep 1.5
k 1432 605; away; snap repeat-menu
k 1443 877 1 2; away; snap repeat-next

python3 "$repo/shots/notes.py" "$tmp/out" "$dest" "$lang"
echo "$tmp"
