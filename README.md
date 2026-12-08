# Benajarafe Weather Station · Метеостанция Бенахарафе

## 📱 Скачать для Android (.apk) / Download for Android (.apk)

**[⬇️ benajarafe-weather-v1.0.1.apk — прямая ссылка / direct download link](https://github.com/elatroniks-sudo/benajarafe-weather/releases/latest/download/benajarafe-weather-v1.0.1.apk)**

- **RU:** Подписанный релизный APK (Capacitor-обёртка терминала, подпись APK Signature Scheme v2/v3).
  Устанавливается на Android 7.0+; при установке может потребоваться разрешение «из неизвестных источников».
  Приватный ключ подписи (`release.jks`) хранится локально и намеренно не попадает в git —
  будущие обновления ставятся поверх тем же ключом.
- **EN:** Signed release APK (Capacitor wrapper of the terminal, APK Signature Scheme v2/v3).
  Installs on Android 7.0+; allow "unknown sources" if prompted.
  The signing key (`release.jks`) is kept locally and deliberately excluded from git —
  future updates install over the top with the same key.

[🟢 Live demo / Живая демо-версия](https://elatroniks-sudo.github.io/benajarafe-weather/)

---

## RU

**Benajarafe Terminal** — автономный однофайловый (`index.html`) метеорологический, морской
и климатологический терминал для поселения **Бенахарафе** (муниципалитет Vélez-Málaga,
комарка Axarquía, провинция Málaga, Испания). Без фреймворков, сборщиков и CDN:
чистый HTML + CSS + Vanilla JS (Canvas 2D, Web Audio API, SVG, Fetch API, LocalStorage).

### Возможности

- **Живой прогноз Open-Meteo** (открытые API без ключа): текущая погода, 14 дней
  почасово и по дням, восход/закат, УФ-индекс с безопасным временем для 4 фототипов кожи.
- **Море Альборана**: высота и период волн, зыбь, температура воды, течение,
  автоматический флаг пляжа (зелёный/жёлтый/красный) и рекомендация для купания,
  SUP, каякинга и рыбалки; бейдж `AVISO COSTERO: MAREJADA EN ALBORÁN` при волне > 1,5 м.
- **Детектор локальных ветров Аксаркии**: Terral (сухой фёновый), Levante (влажный нагон),
  Poniente (океанский), морской бриз и штиль — с пожарной/тепловой нагрузкой.
- **Карта облачности и фронтов**: сетка 5×5 точек одним multi-point запросом,
  подложка Esri Dark Gray, билинейная интерполяция поля облачности, ветровые частицы,
  таймлайн +48 ч с проигрыванием, слои «облака / нижний ярус / осадки», оффлайн-контур берега.
- **Агро- и эко-мониторинг**: European AQI, PM10/PM2.5, пыль Сахары (калима), пыльца оливы
  и злаков, ET₀ и комфорт субтропических культур (авокадо, манго, олива).
- **Климатологический архив**: нормы 12 месяцев с наложением прогноза.
- **What-If Lab**: слайдеры ветра, температуры, пыли и волн для тестов сценариев.
- **Звук прибоя и ветра** на Web Audio API, синхронный с реальной высотой волн.
- Интерфейс на **RU / ES / EN**, единицы °C·км/ч·гПа ↔ °F·узлы·мм рт. ст.,
  микрозоны Costa (2 м) / Alto (145 м), темы Auto Sky / Dark Glass / High-Contrast.

### Запуск

Откройте `index.html` в любом современном браузере — либо используйте живую демо-версию выше.
При отсутствии интернета терминал честно показывает красное уведомление с текстом ошибки;
симулятор климата доступен только как явный тестовый режим.

### Данные

- Погода: `api.open-meteo.com/v1/forecast` (timezone Europe/Madrid)
- Море: `marine-api.open-meteo.com/v1/marine`
- Воздух: `air-quality-api.open-meteo.com/v1/air-quality`
- Подложка карты: Esri World Dark Gray Base (без ключа)

---

## EN

**Benajarafe Terminal** is a self-contained single-file (`index.html`) meteorological,
marine and climatic terminal for the village of **Benajarafe** (Vélez-Málaga, Axarquía,
Málaga, Spain). No frameworks, bundlers or CDNs: pure HTML + CSS + Vanilla JS
(Canvas 2D, Web Audio API, SVG, Fetch API, LocalStorage).

### Features

- **Live Open-Meteo forecast** (keyless open APIs): current conditions, 14 days hourly
  and daily, sunrise/sunset, UV index with safe sun time for 4 skin phototypes.
- **Alborán Sea**: wave height and period, swell, sea surface temperature, currents,
  automatic beach flag (green/yellow/red) with advice for swimming, SUP, kayaking
  and shore fishing; `AVISO COSTERO: MAREJADA EN ALBORÁN` badge when waves exceed 1.5 m.
- **Axarquía wind detector**: Terral (dry foehn), Levante (humid onshore), Poniente
  (ocean breeze), sea breeze and calm — with fire/heat load index.
- **Cloud cover & fronts map**: 5×5 point grid in a single multi-point request,
  Esri Dark Gray basemap, bilinear-interpolated cloud field, wind particles,
  +48 h timeline with playback, layers (all clouds / low level / precipitation),
  offline vector coastline fallback.
- **Agro & eco monitoring**: European AQI, PM10/PM2.5, Saharan dust (calima),
  olive and grass pollen, ET₀ and comfort index for subtropical crops
  (avocado, mango, olive).
- **Climate archive**: 12-month normals with forecast overlay.
- **What-If Lab**: wind / temperature / dust / wave sliders for scenario testing.
- **Procedural surf and wind audio** (Web Audio API) synced to real wave height.
- Interface in **RU / ES / EN**, units °C·km/h·hPa ↔ °F·knots·mmHg,
  microzones Costa (2 m) / Alto (145 m), themes Auto Sky / Dark Glass / High-Contrast.

### Run

Open `index.html` in any modern browser — or use the live demo above.
Without internet the terminal shows a red notification with the exact error text;
the climate simulator exists only as an explicit test mode.

### Data sources

- Weather: `api.open-meteo.com/v1/forecast` (timezone Europe/Madrid)
- Marine: `marine-api.open-meteo.com/v1/marine`
- Air quality: `air-quality-api.open-meteo.com/v1/air-quality`
- Map basemap: Esri World Dark Gray Base (keyless)