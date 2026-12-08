#!/bin/bash
# Подпись release-APK ключом release-v2.jks (alias из env-файла).
# Пароль читается в переменную и не печатается.
# Использование: tools/sign_apk.sh <выровненный.apk> <итоговый.apk>
set -euo pipefail
# apksigner — Java-инструмент, на этом Mac Java не в PATH
export JAVA_HOME=/opt/homebrew/opt/openjdk@21
export PATH="$JAVA_HOME/bin:$PATH"
SRC="${1:?usage: sign_apk.sh <aligned.apk> <out.apk>}"
OUT="${2:?usage: sign_apk.sh <aligned.apk> <out.apk>}"
ENVF="/Volumes/JMicron 2TB/Utsuwa2/Private/bj_release_ks.env"
[ -f "$ENVF" ] || { echo "no env file: $ENVF (см. AGENTS.md §1)"; exit 2; }
# построчный разбор env-файла: значения с пробелами (пути) сохраняются целиком
BJ_KS_PASS="$(sed -n 's/^BJ_KS_PASS=//p' "$ENVF" | head -1)"
BJ_KEY_ALIAS="$(sed -n 's/^BJ_KEY_ALIAS=//p' "$ENVF" | head -1)"
KEYSTORE="$(sed -n 's/^KEYSTORE=//p' "$ENVF" | head -1)"
: "${BJ_KS_PASS:?empty password}" "${BJ_KEY_ALIAS:?empty alias}" "${KEYSTORE:?empty keystore path}"
[ -f "$KEYSTORE" ] || { echo "no keystore: $KEYSTORE"; exit 2; }
export BJ_KS_PASS   # apksigner читает --ks-pass env:BJ_KS_PASS из окружения
APKS="$(ls -d "$HOME/Library/Android/sdk"/build-tools/*/apksigner | sort -V | tail -1)"
"$APKS" sign --ks "$KEYSTORE" --ks-key-alias "$BJ_KEY_ALIAS" \
  --ks-pass env:BJ_KS_PASS --key-pass env:BJ_KS_PASS --out "$OUT" "$SRC"
"$APKS" verify --verbose "$OUT" | head -4
echo "SIGNED: $OUT"