#!/bin/sh
set -eu

range=$1..$2
top="repos/$GITHUB_REPOSITORY/commits/$2/check-runs?per_page=100"
tries=0
while :; do
  latest=$(for commit in $(git rev-list "$range"); do
    gh api "repos/$GITHUB_REPOSITORY/commits/$commit/check-runs?per_page=100" \
      --jq '.check_runs[] | [.name, .conclusion // "waiting"] | @tsv'
  done | awk -F '\t' '!/^One-liner on / && !($1 in seen) { seen[$1] = 1; print $2 "\t" $1 }')
  failed=$(printf '%s\n' "$latest" | grep -vE '^(success|waiting|cancelled)	|^$' || true)
  if [ -n "$failed" ]; then
    echo "スタックの CI が通っていません。直しをスタックに入れてから、もう一度実行してください。" >&2
    printf '%s\n' "$failed" >&2
    exit 1
  fi
  if [ -n "$(gh api "$top" --jq '.check_runs[].name')" ] &&
    ! printf '%s\n' "$latest" | grep -qE '^(waiting|cancelled)	'; then exit 0; fi
  tries=$((tries + 1))
  if [ "$tries" -ge "${SITE_CHECK_TRIES:-60}" ]; then
    echo "スタックの CI が終わりません。" >&2
    exit 1
  fi
  sleep "${SITE_CHECK_WAIT:-10}"
done
