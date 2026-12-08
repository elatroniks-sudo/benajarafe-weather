# AGENTS.md — агентский файл проекта Benajarafe Weather

Правила и карта проекта для Зайи (и любой другой сессии/агента). Файл обновляется
**после каждого релиза**: журнал (§3), pointers (§1), пайплайны (§2).

## 1. Ключи и пароли — только указатели

ПРАВИЛО: реальные значения ключей/паролей в этот файл и в git **никогда** не
попадают (репозиторий публичный). Здесь — где их взять и как подставить в env.

| Что | Где брать | Как использовать |
|---|---|---|
| SSH на HA OS | `zaya@192.168.8.160`, пароль `/Volumes/JMicron 2TB/Utsuwa2/Private/ha_ssh_zaya.env` (`HA_SSH_PASSWORD`) | `tools/ha_run.exp '<команда>'` (expect сам читает env-файл) |
| Long-lived token HA | `/Volumes/JMicron 2TB/Utsuwa2/Private/ha_token_zaya.txt` | только если нужен REST API; в чат не печатать |
| Ключ подписи Android | `release-v2.jks` в корне репо (в .gitignore), alias `benajarafe` | `tools/sign_apk.sh` сам читает пароль |
| Пароль keystore | `/Volumes/JMicron 2TB/Utsuwa2/Private/bj_release_ks.env` (`BJ_KS_PASS`, mode 600) | читать в переменную shell-команды; не печатать |
| Старый ключ `release.jks` | пароль **утрачен** (не сохранился между сессиями) | v1.0.0–v1.0.5 подписаны им; с v1.0.6 — новый ключ: обновление поверх старых APK требует одного удаления |
| GitHub | `gh` CLI авторизован как `elatroniks-sudo` | токеном руками не заниматься |
| Java для Gradle | `JAVA_HOME=/opt/homebrew/opt/openjdk@21` | экспортировать в каждой сборочной команде |
| Android SDK | `$HOME/Library/Android/sdk` (build-tools/36.0.0: zipalign, apksigner, aapt2) | пути из `tools/*.sh` |
| puppeteer-core / qrcode | `node_modules` проекта | запускать скрипты с `NODE_PATH=/Volumes/JMicron 2TB/test3/node_modules` |
| Журнал дежурств | `/Volumes/JMicron 2TB/PHOTO/TELE_BOT/zaya_workspace/tools/duty.py` | `--who --what --files --status [--next]` |

Запреты: значения не печатать в чат/логи/коммиты; env-файлы и `*.jks` не коммитить;
если нужного env-файла нет — спросить Игоря, пароли не угадывать, ключ молча не менять.

## 2. Пайплайны и инструменты (tools/)

- `tools/build_android.sh` — копия `index.html` → `www/`, `npx cap sync android`,
  `gradlew assembleRelease`, zipalign; печатает sha256 index/www/assets (должны совпадать).
- `tools/sign_apk.sh <aligned.apk> <out.apk>` — подпись `release-v2.jks` (пароль из
  `bj_release_ks.env`) + `apksigner verify --verbose`.
- `tools/deploy_ha.sh <git-ref> <версия>` — бэкап www-файла, деплой index.html из
  репо, бамп `?v=` в дашборде, `ha core check`, `ha core restart`, poll панели (HTTP 200).
- `tools/smoke_i18n.js` — паритет и покрытие ключей I18N во всех 8 языках
  (`node tools/smoke_i18n.js`); синтаксис отдельно: извлечь `<script>` и `node --check`.
- `tools/audit_i18n.js` — полный аудит переводов: паритет ключей, пустые значения,
  «чужое» письмо в значении (кириллица/CJK/арабская вязь), полнота `wmo`, захардкоженные
  строки UI в JS, текстовые узлы и aria-атрибуты без i18n
  (`node tools/audit_i18n.js [ru,es,…]` — exit 1 при FAIL).
- `tools/ha_run.exp '<команда>'` — команда на HA OS по SSH (пароль из env-файла).
- `tools/gen-icon.mjs` — генерация иконок приложения (чистый Node, без зависимостей).

**Порядок релиза:** правка `index.html` → `smoke_i18n.js` → скриншоты/README →
`git push` → `build_android.sh` → `sign_apk.sh` → `gh release create` (заметки
EN→RU→ES) → `deploy_ha.sh` → запись в DUTY.md и §3 → отчёт Игорю.

## 3. Журнал работ

- **v1.0.10 (2026-12-08)** — публикация фикса иконки и свежая витрина. Код — как в
  **79f80d2** (ровно одна 🎣 в заголовке вкладки рыбалки: эмодзи убран из всех 8 значений
  `fish.title`, дубль не возвращается при смене языка); выпущено как **v1.0.10**
  (versionCode 11, ключ `release-v2.jks`, подпись v2+v3, sha APK cf1a9b30…; 3 виджет-рецептора
  и 8 локалей в arsc на месте). Витрина: устаревшие скриншоты удалены, сняты 6 новых плиток
  390×844 @2x (герой с тремя зонами и LIVE, компас+УФ, карта облаков, график клёва, карточка
  OBIS с латынью, агро) — сетка 3×2 одной высоты; в README явный блок
  `Multilanguage support: ES / EN / DE / DA / FR / 中文 / RU / العربية` с пометкой RTL для
  العربية, описания на 8 языках приведены к реальности (3 микрозоны, OBIS-латынь, без
  What-If/симулятора, добавлена секция AR) — коммит **d93fa91**, QR перегенерирован.
  HA: `?v=1.0.10`, бэкап `.bak-1.0.10`, sha www a3370533… (= index/www/APK),
  `ha core check` «System is ready!», PANEL 200. Проверки: apksigner verify v2+v3 true,
  aapt2 badging vc11/vn1.0.10, прямая ссылка релиза 200 apk, Pages built @ d93fa91.
- **v1.0.9 (2026-12-08)** — чистый интерфейс и латынь в OBIS. Удалены кнопка «Симулятор»
  и панель сценариев What-If Lab вместе с кодом: `buildSim`, `mulberry32`, `simSunTimes`,
  `dayOfYear`, `state.sandbox`/`state.forcedSim`, CSS `.slider-row`/`.sandbox-flag` и
  14 мёртвых ключей i18n (`ctl.forceSim*`, `hero.sandbox`, `climate.sandbox`, `climate.sb.*`,
  `src.sim`, `hdr.sim`) — словарь теперь **323 ключа × 8 языков**; терминал всегда на
  реальных Open-Meteo (`state.source` = idle/live/partial/err), бейдж и телеметрия без
  «симулятора». Мобильная сетка шапки задана явно (зоны/язык/единицы/тема — на всю ширину,
  «Звук»+«Обновить» пополам) — без «дыр» справа. OBIS: автоперевод WoRMS/GBIF и словарь
  `OBIS_LOCAL` удалены; список видов — `/v3/checklist` (taxonRank + records), дата последней
  фиксации — `/v3/occurrence`; остаются только ранг Species (роды/семейства отброшены);
  заголовок — оригинальная латынь курсивом (`direction:ltr; unicode-bidi:isolate`), дата —
  отдельный LTR-остров `.obis-num` (иначе в арабском RTL «2025-12-25» собиралось задом
  наперёд); кэш `benajarafe_obis_latin_v1` (24 ч), устаревшие `bj_obis_v2`, `bj_vn_v2`,
  `bj_forcedsim` удаляются при старте (`LEGACY_KEYS`). Коммит **5e47420**; release
  **v1.0.9** (versionCode 10, ключ `release-v2.jks`, подпись v2+v3, sha APK 665f517a…);
  HA `?v=1.0.9`. Проверки: smoke 8×323, audit PASS, `node --check` OK, DOM-проверка
  **92/92 PASS** (RTL-дата, симметричная сетка шапки на 390 px, ноль ошибок консоли).
- **v1.0.8 (2026-12-08)** — арабский язык (`ar` / العربية) с полным RTL: `<html dir="rtl">`
  только для ar, панель кнопок языков, canvas, SVG-компас и числовые значения остаются LTR
  (`direction:ltr` + `unicode-bidi:isolate`); порядок кнопок **ES|EN|DE|DA|FR|中文|RU|العربية**,
  на мобильных сетка 4×2 (`min-height:38px`, без обрезания 中文/العربية); словарь `ar` —
  **337 ключей × 8 языков** (паритет smoke + audit), `months`/`wmo` тоже арабские; aria-подписи
  вынесены в i18n через `data-i18n-aria` (19 ключей); захардкоженные строки UI переведены
  (бейджи AVISO/CALIMA, «с»/«мс» периода и телеметрии, причины пожарного уровня, ошибки
  `guardUrl`); OBIS: `VN_LANG_ALIAS.ar = ['arabic','العربية','ara','arb']` (WoRMS даёт полные
  имена, GBIF — коды; короткое `'ar'` намеренно исключено, чтобы не ловить армянский) +
  арабский резерв для *Larus fuscus*, *Chamelea gallina*, *Aequipecten opercularis* и 10 рыб;
  карточка вида не дублирует испанское имя, если оно уже входит в арабское (`fishSubLine`).
  Коммит **c86ad96**; release **v1.0.8** (versionCode 9, ключ `release-v2.jks`, подпись v2+v3);
  HA `?v=1.0.8`. Проверки: smoke 8×337, audit PASS, DOM-проверка RTL 48/48 PASS,
  скриншоты AR (мобильные + десктоп) — компас и графики не зеркалятся.
- **v1.0.7 (2026-12-08)** — промежуточная микрозона `🏡 Loma · 50 м` между Costa 2 м и
  Alto 145 м (три кнопки поровну в один ряд; профиль `ZONE_PROFILE`: градиент −0.32 °C,
  ветер ×1.041, порывы ×1.051, RH −1.4, орографическая поправка давления −0.31 гПа;
  выбор хранится в `bj_zone`); блок OBIS переработан: все 461 наблюдение сектора
  сгруппированы по уникальному `scientificName` в **74 вида** (без дублей, сортировка по
  числу записей, самая свежая дата), birds/моллюски/ракообразные сохранены; народное
  название переводится цепочкой локальный словарь → WoRMS → GBIF → английский, кэш
  `bj_vn_v2` keyed по виду (одна запись вида наполняет все 7 языков, 7 дней); внешние
  строки экранируются `escHtml`. Коммит **56f43c4**; release **v1.0.7** (versionCode 8,
  тот же ключ `release-v2.jks`); HA `?v=1.0.7`, sha www 2ba1cc50…, core check + restart,
  панель 200. Smoke: 302 ключа × 7 языков + DOM-проверка 24/24 PASS.
- **v1.0.6 (2026-12-08)** — приоритет ES/EN (порядок кнопок ES|EN|RU|DE|FR|DA|中文,
  язык по умолчанию `es`); полная 7-язычная локализация Pesca: 14 наживок, 5 техник,
  Solunar Major/Minor, Baila 25 см (как Lubina); Caballa/Jurel — реальная pelagic-снасть,
  Pargo/Lenguado + Navaja/Calamar; 6 ES-плиток 780×1688 и qr-apk пересняты/перегенерированы;
  коммиты **46afcff**, **304faf9**; release **v1.0.6** (versionCode 7) с новым ключом
  `release-v2.jks`; HA `?v=1.0.6`, core check + restart, панель 200. Smoke: 300 ключей × 7
  языков + DOM-проверка Pesca на всех 7 языках.
- **v1.0.5 (2026-12-08)** — скругление обводки подписей на карте, кнопка 中文, nowrap,
  локализация единиц (km/h, hPa, mm, мкг/м³…); коммиты cbfa2a8, 81902f3; APK vc6; HA ?v=1.0.5.
- **v1.0.4 (2026-12-08)** — вкладка Pesca (индекс клёва, Solunar, рейтинг 10 видов, OBIS);
  коммит 34e5c07; APK vc5; HA ?v=1.0.4.
- **v1.0.3 (2026-12-08)** — 7 языков + локализованные ярлыки виджетов; коммит a771aee; APK vc4.
- **v1.0.2 (2026-12-08)** — три нативных виджета (2×1, 4×1, 4×2); коммит 878bb49; APK vc3.
- **v1.0.1 (2026-12-08)** — центровка на мобильных, облачная карта 3×3 + кэш + fallback; APK vc2.
- **v1.0.0 (2026-12-08)** — первый релиз терминала; APK vc1.

Подробнее по версиям — память `benajarafe-weather-terminal` и `DUTY.md`.

## 4. Правила на будущее

- После каждого релиза: обновить §3 здесь, память проекта и DUTY.md; в README и HA
  поднять версию (`?v=`), QR на APK — перегенерировать.
- Пароли и ключи: значения не фиксировать нигде в git; обновлять pointers §1, если
  источник сменился.
- Служебные скрипты: пути — argv-формой, `shell=False`, белый список путей для временных
  файлов; секреты — только из env-файлов в `Utsuwa2/Private/`.