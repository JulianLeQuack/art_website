#!/usr/bin/env bash
set -euo pipefail
docker compose version

# Keep mutations and Compose resources isolated from the owner's working tree.
tmp=$(mktemp -d)
cp Dockerfile .dockerignore compose.yaml nginx.conf package*.json index.html tsconfig.json "$tmp/"
cp -R src public "$tmp/"
cd "$tmp"
export COMPOSE_PROJECT_NAME="portfolio-smoke-$$"
cleanup() {
  docker compose down --rmi local
  rm -rf "$tmp"
}
trap cleanup EXIT
unset PORT
docker compose up --build --wait --wait-timeout 90
docker compose ps
id=$(docker compose ps -q site)
test "$(docker inspect -f '{{.State.Health.Status}}' "$id")" = healthy
test "$(docker compose exec -T site id -u)" != 0
test "$(docker inspect -f '{{range .Mounts}}{{if eq .Destination "/site/content"}}{{.Type}}:{{.RW}}{{end}}{{end}}' "$id")" = bind:false
docker compose exec -T site sh -ec 'cd /site; test -f index.html; for item in .git node_modules src package.json; do test ! -e "$item"; done'

url=http://127.0.0.1:8080
test "$(curl -sS -o /dev/null -w '%{http_code}' "$url/")" = 200
test "$(curl -sS -o /dev/null -w '%{http_code}' "$url/unknown")" = 404
catalog=public/content/artworks.json
curl -fsS -D headers "$url/content/artworks.json" | cmp - "$catalog"
grep -iE '^cache-control: no-cache[[:space:]]*$' headers
printf '[]\n' > "$catalog"
curl -fsS "$url/content/artworks.json" | cmp - "$catalog"
cp public/content/images/1.webp public/content/images/probe.webp
curl -fsS "$url/content/images/probe.webp" | cmp - public/content/images/probe.webp
printf '{' > "$catalog"
curl -fsS "$url/content/artworks.json" | cmp - "$catalog"
curl -fsS "$url/" >/dev/null
test "$(docker compose ps -q site)" = "$id"
test "$(docker inspect -f '{{.RestartCount}}' "$id")" = 0

docker compose down
mv public/content public/backup
export PORT=3000
docker compose up --wait --wait-timeout 90
curl -fsS http://127.0.0.1:3000/ >/dev/null
test "$(curl -sS -o /dev/null -w '%{http_code}' http://127.0.0.1:3000/content/artworks.json)" = 404
