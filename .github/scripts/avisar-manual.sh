#!/usr/bin/env bash
# Avisa en Slack de uno o varios manuales, en un solo mensaje, cuando sus páginas ya están en línea.
# Uso: SLACK_WEBHOOK_URL=... SITE_URL=... avisar-manual.sh <carpeta> [<carpeta>...]
set -euo pipefail

: "${SLACK_WEBHOOK_URL:?Falta el secreto SLACK_WEBHOOK_URL en el repositorio}"
: "${SITE_URL:?Falta SITE_URL}"
: "${1:?Falta el nombre de la carpeta del manual}"
WAIT_ATTEMPTS="${WAIT_ATTEMPTS:-60}"
WAIT_SECONDS="${WAIT_SECONDS:-10}"

lines=()
for slug in "$@"; do
  [[ "$slug" =~ ^[a-z0-9-]+$ ]] || { echo "Nombre de manual no válido: usa minúsculas, números y guiones" >&2; exit 1; }
  file="manuales/$slug/index.html"
  [[ -f "$file" ]] || { echo "No existe $file" >&2; exit 1; }

  # Las entidades HTML (&amp; &lt; &gt;) son las mismas que usa Slack.
  title=$(sed -n 's:.*<h1>\(.*\)</h1>.*:\1:p' "$file" | head -n 1)
  description=$(sed -n 's:.*<meta name="description" content="\([^"]*\)".*:\1:p' "$file" | head -n 1)
  [[ -n "$title" ]] || { echo "$file necesita un <h1> en una sola línea" >&2; exit 1; }

  url="${SITE_URL%/}/manuales/$slug/"
  for ((i = 1; ; i++)); do
    curl -fsS -o /dev/null "$url" 2>/dev/null && break
    ((i < WAIT_ATTEMPTS)) || { echo "La página no apareció a tiempo: $url" >&2; exit 1; }
    sleep "$WAIT_SECONDS"
  done
  lines+=("<$url|$title>")
done

if (($# == 1)); then
  text="*Nuevo manual:* ${lines[0]}"$'\n'"$description"
else
  text="*$# manuales nuevos*"
  for line in "${lines[@]}"; do text+=$'\n'"• $line"; done
  text+=$'\n'"Van en orden y cada uno repasa los anteriores. Empieza aquí: ${SITE_URL%/}/"
fi

jq -n --arg text "$text" '{text: $text}' |
  curl -fsS -H 'Content-Type: application/json' --data-binary @- "$SLACK_WEBHOOK_URL"
echo " Aviso enviado: $*"
