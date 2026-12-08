#!/bin/bash
# Деплой index.html в HA OS: бэкап, обновление www, бамп ?v= в дашборде,
# ha core check, ha core restart, poll панели.
# Использование: tools/deploy_ha.sh <git-ref> <версия для ?v=, напр. 1.0.6>
set -euo pipefail
REF="${1:?usage: deploy_ha.sh <git-ref> <version>}"
VER="${2:?usage: deploy_ha.sh <git-ref> <version>}"
HERE="$(cd "$(dirname "$0")" && pwd)"
EXP="$HERE/ha_run.exp"
"$EXP" "sudo cp -f /homeassistant/www/benajarafe-weather.html /homeassistant/www/benajarafe-weather.html.bak-$VER && curl -fsSL https://raw.githubusercontent.com/elatroniks-sudo/benajarafe-weather/$REF/index.html -o /tmp/bj-ha.html && sudo cp -f /tmp/bj-ha.html /homeassistant/www/benajarafe-weather.html && sudo sed -i -E 's/\?v=1\.0\.[0-9]+r?/?v=$VER/' /homeassistant/dashboards/benajarafe_weather.yaml && grep -n 'benajarafe-weather.html' /homeassistant/dashboards/benajarafe_weather.yaml && sha256sum /homeassistant/www/benajarafe-weather.html"
"$EXP" 'sudo su - -c "ha core check"' | tail -2
"$EXP" 'sudo su - -c "ha core restart"' | tail -1
"$EXP" "sleep 45; curl -s -o /dev/null -w 'PANEL %{http_code}\n' 'http://127.0.0.1:8123/local/benajarafe-weather.html?v=$VER'"