#!/bin/sh
set -eu

api=${MALAKT_MAHOZ_RELEASE_API:-https://api.github.com/repos/ema0315/malakt-mahoz/releases/latest}

os=$(uname -s)
arch=$(uname -m)

locale=${LC_ALL:-}
if [ -z "$locale" ] && [ "$os" = Darwin ]; then
  locale=$(defaults read -g AppleLanguages 2>/dev/null | sed -n 's/^[[:space:]]*"\{0,1\}\([A-Za-z][A-Za-z_-]*\).*/\1/p' | head -n 1)
fi
[ -n "$locale" ] || locale=${LC_MESSAGES:-${LANG:-}}
case "$locale" in
  ja | ja[-_.]*) lang=ja ;;
  *) lang=en ;;
esac

say() {
  if [ "$lang" = ja ]; then echo "$2"; else echo "$1"; fi
}

fail() {
  say "Could not install Malakt Mahoz. $1" "Malakt Mahoz をインストールできませんでした。$2" >&2
  exit 1
}

if [ "$os" = Darwin ] && [ "$(sysctl -n hw.optional.arm64 2>/dev/null || echo 0)" = 1 ]; then
  arch=arm64
fi
case "$os-$arch" in
  Darwin-arm64) platform=macos-aarch64 ;;
  Linux-x86_64) platform=linux-x86_64 ;;
  *) fail "There is no app for $os $arch." "$os $arch 用のアプリはありません。" ;;
esac

command -v curl >/dev/null || fail "curl was not found." "curl が見つかりません。"
command -v tar >/dev/null || fail "tar was not found." "tar が見つかりません。"

release=$(curl -fsSL -H 'Accept: application/vnd.github+json' "$api") \
  || fail "The latest release could not be fetched from $api." "最新のリリースを $api から取得できませんでした。"
fields=$(printf '%s' "$release" | tr ',{}' '\n\n\n')
tag=$(printf '%s\n' "$fields" | sed -n 's/^[[:space:]]*"tag_name"[[:space:]]*:[[:space:]]*"\([^"]*\)".*/\1/p' | head -n 1)
[ -n "$tag" ] || fail "The response from $api has no version." "$api の応答にバージョンがありません。"
version=${tag#v}
name="malakt-mahoz-v$version-$platform"
archive="$name.tar.gz"
urls=$(printf '%s\n' "$fields" | sed -n 's/^[[:space:]]*"browser_download_url"[[:space:]]*:[[:space:]]*"\([^"]*\)".*/\1/p')
archive_url=$(printf '%s\n' "$urls" | grep "/$archive\$" | head -n 1 || true)
sums_url=$(printf '%s\n' "$urls" | grep '/SHA256SUMS$' | head -n 1 || true)
[ -n "$archive_url" ] || fail "$tag does not contain $archive." "$tag に $archive がありません。"
[ -n "$sums_url" ] || fail "$tag does not contain SHA256SUMS." "$tag に SHA256SUMS がありません。"

minimum_url=$(printf '%s\n' "$urls" | grep '/minimum-os$' | head -n 1 || true)
if [ -n "$minimum_url" ]; then
  minimums=$(curl -fsSL "$minimum_url") || fail "$minimum_url could not be downloaded." "$minimum_url をダウンロードできませんでした。"
  minimum=$(printf '%s\n' "$minimums" | awk -v platform="$platform" '$1 == platform { print $2; exit }')
  if [ "$os" = Darwin ]; then
    system=macOS
    current=$(sw_vers -productVersion 2>/dev/null || true)
  else
    system=glibc
    current=$(getconf GNU_LIBC_VERSION 2>/dev/null | sed 's/^glibc //' || true)
  fi
  if [ -n "$minimum" ] && ! awk -v current="$current" -v minimum="$minimum" 'BEGIN {
    split(current, have, "."); count = split(minimum, need, ".")
    for (i = 1; i <= count; i++) if (have[i] + 0 != need[i] + 0) exit (have[i] + 0 < need[i] + 0)
  }'; then
    fail "$tag needs $system $minimum or later. This one is ${current:-unknown}." "$tag には $system $minimum 以降が必要です。今のバージョンは ${current:-不明}です。"
  fi
fi

tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT INT TERM

say "Downloading $archive from $tag." "$tag の $archive をダウンロードしています。"
curl -fsSL -o "$tmp/$archive" "$archive_url" || fail "$archive_url could not be downloaded." "$archive_url をダウンロードできませんでした。"
curl -fsSL -o "$tmp/SHA256SUMS" "$sums_url" || fail "$sums_url could not be downloaded." "$sums_url をダウンロードできませんでした。"

expected=$(awk -v file="$archive" '{ name = $2; sub(/^\*/, "", name); if (name == file) { print $1; exit } }' "$tmp/SHA256SUMS")
[ -n "$expected" ] || fail "SHA256SUMS has no hash for $archive." "SHA256SUMS に $archive のハッシュがありません。"
if command -v sha256sum >/dev/null; then
  actual=$(sha256sum "$tmp/$archive" | cut -d ' ' -f 1)
else
  actual=$(shasum -a 256 "$tmp/$archive" | cut -d ' ' -f 1)
fi
[ "$actual" = "$expected" ] || fail "The hash of $archive does not match SHA256SUMS." "$archive のハッシュが SHA256SUMS と一致しません。"

tar -xzf "$tmp/$archive" -C "$tmp" || fail "$archive could not be extracted." "$archive を展開できませんでした。"
unpacked="$tmp/$name"

case "$platform" in
  macos-*)
    apps=${MALAKT_MAHOZ_APPS:-}
    if [ -z "$apps" ]; then
      if [ -w /Applications ]; then apps=/Applications; else apps="$HOME/Applications"; fi
    fi
    mkdir -p "$apps" || fail "$apps could not be created." "$apps を作成できませんでした。"
    app="$apps/Malakt Mahoz.app"
    incoming="$apps/.Malakt Mahoz.app.new"
    outgoing="$apps/.Malakt Mahoz.app.old"
    rm -rf "$incoming" "$outgoing" || fail "Old temporary files in $apps could not be removed." "$apps に残っている一時ファイルを削除できませんでした。"
    mv "$unpacked/Malakt Mahoz.app" "$incoming" || fail "The app could not be copied to $apps." "$apps にアプリをコピーできませんでした。"
    if [ -e "$app" ]; then
      mv "$app" "$outgoing" || fail "$app could not be replaced." "$app を置き換えられませんでした。"
    fi
    mv "$incoming" "$app" || fail "$app could not be created." "$app を作成できませんでした。"
    rm -rf "$outgoing" || fail "$outgoing could not be removed." "$outgoing を削除できませんでした。"
    if [ -e "$app/Contents/MacOS/malakt" ]; then
      mkdir -p "$HOME/.local/bin" || fail "$HOME/.local/bin could not be created." "$HOME/.local/bin を作成できませんでした。"
      ln -sf "$app/Contents/MacOS/malakt" "$HOME/.local/bin/malakt" || fail "$HOME/.local/bin/malakt could not be created." "$HOME/.local/bin/malakt を作成できませんでした。"
      ln -sf "$app/Contents/MacOS/malakt" "$HOME/.local/bin/malakt-mahoz" || fail "$HOME/.local/bin/malakt-mahoz could not be created." "$HOME/.local/bin/malakt-mahoz を作成できませんでした。"
    fi
    say "Installed $tag to $app." "$tag を $app にインストールしました。"
    ;;
  linux-*)
    bash "$unpacked/install.sh" || fail "install.sh in $archive failed." "$archive の install.sh が失敗しました。"
    say "Installed $tag." "$tag をインストールしました。"
    ;;
esac

if [ -e "$HOME/.local/bin/malakt" ]; then
  say "Run malakt to open the TUI." "TUI は malakt で起動できます。"
  case ":$PATH:" in
    *":$HOME/.local/bin:"*) ;;
    *) say "Add this line to your shell settings: export PATH=\"\$HOME/.local/bin:\$PATH\"" "シェルの設定に次の行を追加してください: export PATH=\"\$HOME/.local/bin:\$PATH\"" ;;
  esac
fi
