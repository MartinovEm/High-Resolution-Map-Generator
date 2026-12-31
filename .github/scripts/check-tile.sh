#!/usr/bin/env bash
# Checks ONE tile of one official photo source, asked the way the app asks for it.
# Usage: bash .github/scripts/check-tile.sh "<source name>" "<tile address>"
# A try passes when the answer is HTTP 200 (a redirect counts as "address moved"), a JPEG/PNG/WebP
# picture (judged by its first bytes: some servers label a good JPEG "application/octet-stream",
# which browsers accept), more than
# 3000 bytes (a blank tile is smaller), and it carries exactly one Access-Control-Allow-Origin
# header that lets the live site read it (without it the app cannot use the source at all).
# Up to 5 tries, a minute apart, so one bad answer or a short outage does not count as a failure.
# The result goes to watchdog-results.txt (ok / fail / skip) and the script always exits 0:
# watchdog-decide.py turns the run red only when a source has failed 3 days in a row.
# NOCOUNT=1: a server that refuses GitHub's servers; its failure is recorded as skip.
name="$1"; url="$2"
results="${RESULTS:-watchdog-results.txt}"
echo "pending|$name|" >> "$results"   # replaced below; stays only if the step is stopped by its time limit
tries="${TRIES:-5}"; pause="${PAUSE:-60}"
origin="https://martinovem.github.io"
hdr=$(mktemp); body=$(mktemp)
for i in $(seq 1 "$tries"); do
  : > "$hdr"; : > "$body"
  code=$(curl -sS -m 45 -D "$hdr" -o "$body" -w '%{http_code}' -H "Origin: $origin" "$url"); rc=$?
  insecure=""
  if [ "$rc" -eq 60 ]; then
    # the server sends an incomplete certificate chain: browsers complete it, curl here cannot,
    # so the tile is checked without certificate verification and only a warning is shown
    insecure=1
    : > "$hdr"; : > "$body"
    code=$(curl -sS -k -m 45 -D "$hdr" -o "$body" -w '%{http_code}' -H "Origin: $origin" "$url"); rc=$?
  fi
  [ "$rc" -eq 0 ] || code=000
  acao=$(grep -i '^access-control-allow-origin:' "$hdr" | tail -n 1 | cut -d: -f2- | tr -d ' \r')
  acaos=$(grep -ci '^access-control-allow-origin:' "$hdr")
  moved=$(grep -i '^location:' "$hdr" | tail -n 1 | cut -d: -f2- | tr -d ' \r')
  magic=$(head -c 12 "$body" | od -An -tx1 | tr -d ' \n')
  size=$(wc -c < "$body" | tr -d ' ')
  case "$magic" in
    ffd8ff*) kind=JPEG ;;
    89504e470d0a1a0a*) kind=PNG ;;
    52494646????????57454250) kind=WebP ;;
    *) kind="" ;;
  esac
  if [ "$code" != "200" ]; then problem="HTTP $code${moved:+ (address moved to $moved)}"
  elif [ -z "$kind" ]; then problem="not a picture: $(head -c 200 "$body" | tr -cd '[:print:]')"
  elif [ "$acaos" -gt 1 ]; then problem="$acaos Access-Control-Allow-Origin headers (browsers refuse that)"
  elif [ "$acao" != "*" ] && [ "$acao" != "$origin" ]; then problem="no Access-Control-Allow-Origin for the site (got '${acao:-none}')"
  elif [ "$size" -lt 3000 ]; then problem="picture of only $size bytes (blank tile?)"
  else
    echo "$name ok: HTTP 200, $kind, $size bytes, Access-Control-Allow-Origin: $acao"
    [ -n "$insecure" ] && echo "::warning title=$name::incomplete certificate chain on the server (browsers complete it); checked without certificate verification"
    echo "ok|$name|" >> "$results"
    exit 0
  fi
  echo "try $i of $tries: $problem"
  [ "$i" -lt "$tries" ] && sleep "$pause"
done
if [ -n "$NOCOUNT" ]; then
  echo "skip|$name|$problem" >> "$results"
  echo "$name: no answer, as usual from GitHub's servers (not counted): $problem"
else
  echo "fail|$name|$problem" >> "$results"
  echo "$name failed: $problem"
fi
exit 0
