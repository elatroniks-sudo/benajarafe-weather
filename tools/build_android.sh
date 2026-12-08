#!/bin/bash
# Сборка release-APK Benajarafe: www + cap sync + gradle + zipalign.
# Пароль подписи здесь НЕ используется (подпись — tools/sign_apk.sh).
# Использование: tools/build_android.sh
set -euo pipefail
cd "$(dirname "$0")/.."
export JAVA_HOME=/opt/homebrew/opt/openjdk@21
export PATH="$JAVA_HOME/bin:$PATH"
cp index.html www/index.html
cmp index.html www/index.html || { echo "WWW COPY MISMATCH"; exit 1; }
npx cap sync android >/dev/null
( cd android && ./gradlew assembleRelease -q )
ZA="$(ls -d "$HOME/Library/Android/sdk"/build-tools/*/zipalign | sort -V | tail -1)"
"$ZA" -f 4 android/app/build/outputs/apk/release/app-release-unsigned.apk /tmp/bj-aligned.apk
shasum -a 256 index.html www/index.html android/app/src/main/assets/public/index.html
echo "ALIGNED: /tmp/bj-aligned.apk"