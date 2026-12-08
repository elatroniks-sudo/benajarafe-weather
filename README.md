# Benajarafe Weather Station · Метеостанция Бенахарафе · Estación meteorológica de Benajarafe

## 📱 Download for Android (.apk) · Скачать для Android · Descargar para Android

**[⬇️ benajarafe-weather-v1.0.5.apk — direct download link · прямая ссылка · enlace directo](https://github.com/elatroniks-sudo/benajarafe-weather/releases/latest/download/benajarafe-weather-v1.0.5.apk)**

- **EN:** Signed release APK (Capacitor wrapper of the terminal, APK Signature Scheme v2/v3).
  Installs on Android 7.0+; allow "unknown sources" if prompted.
  The signing key (`release.jks`) is kept locally and deliberately excluded from git —
  future updates install over the top with the same key.
- **RU:** Подписанный релизный APK (Capacitor-обёртка терминала, подпись APK Signature Scheme v2/v3).
  Устанавливается на Android 7.0+; при установке может потребоваться разрешение «из неизвестных источников».
  Приватный ключ подписи (`release.jks`) хранится локально и намеренно не попадает в git —
  будущие обновления ставятся поверх тем же ключом.
- **ES:** APK de release firmado (envoltura Capacitor del terminal, APK Signature Scheme v2/v3).
  Se instala en Android 7.0+; permite «orígenes desconocidos» si se pide.
  La clave de firma (`release.jks`) se conserva en local y se excluye deliberadamente de git —
  las actualizaciones futuras se instalan encima con la misma clave.

[🟢 Live demo · Живая демо-версия · Demo en vivo](https://elatroniks-sudo.github.io/benajarafe-weather/)

## 🖼 Showcase · Витрина · Escaparate

<table align="center">
  <tr>
    <td align="center" width="50%">
      <a href="https://elatroniks-sudo.github.io/benajarafe-weather/"><img src="assets/qr/qr-web.png" width="180" alt="QR: web app (HTML)"></a><br>
      <b>Web-версия / Web App (HTML)</b><br>
      <a href="https://elatroniks-sudo.github.io/benajarafe-weather/">elatroniks-sudo.github.io/benajarafe-weather</a>
    </td>
    <td align="center" width="50%">
      <a href="https://github.com/elatroniks-sudo/benajarafe-weather/releases/latest/download/benajarafe-weather-v1.0.5.apk"><img src="assets/qr/qr-apk.png" width="180" alt="QR: Android APK v1.0.5"></a><br>
      <b>Android приложение (Signed APK v1.0.5)</b><br>
      <a href="https://github.com/elatroniks-sudo/benajarafe-weather/releases/latest/download/benajarafe-weather-v1.0.5.apk">⬇️ benajarafe-weather-v1.0.5.apk</a>
    </td>
  </tr>
</table>

<table align="center">
  <tr>
    <td align="center" width="33%"><img src="assets/screenshots/es-main.png" width="250" alt="Vista principal en español"></td>
    <td align="center" width="33%"><img src="assets/screenshots/es-pesca.png" width="250" alt="Pronóstico de Pesca en español"></td>
    <td align="center" width="33%"><img src="assets/screenshots/es-agro.png" width="250" alt="Monitorización Agro en español"></td>
  </tr>
  <tr>
    <td align="center"><i>Vista principal (Tiempo, Mar de Alborán y Nubes)</i></td>
    <td align="center"><i>Pronóstico de Pesca (Benajarafe – Chilches)</i></td>
    <td align="center"><i>Monitorización Agro y Calidad del Aire (Axarquía)</i></td>
  </tr>
</table>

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
- **Cloud cover & fronts map**: 3×3 point grid (9 points) in a single multi-point
  request with 4 fields, sequential fetch after the main ones (450 ms delay),
  `referrerPolicy: no-referrer`, 30-minute localStorage cache and a single-point
  fallback on rate limits; Esri Dark Gray basemap, bilinear interpolation of the
  cloud field, wind particles, +48 h timeline with playback, layers (all clouds /
  low level / precipitation), offline vector coastline fallback.
- **Agro & eco monitoring**: European AQI, PM10/PM2.5, Saharan dust (calima), olive
  and grass pollen, ET₀ and comfort index for subtropical crops (avocado, mango, olive).
- **Climate archive**: 12-month normals with forecast overlay.
- **What-If Lab**: wind / temperature / dust / wave sliders for scenario testing.
- **Procedural surf and wind audio** (Web Audio API) synced to real wave height.
- **Native Android home widgets**: three sizes (2×1 compact, 4×1 info bar, 4×2 card
  with +3…+12 h forecast), Axarquía wind and Alborán sea temperature; offline shows
  the last saved values.
- **Fishing forecast tab (Benajarafe – Chilches)**: live bite index with a 48 h chart
  and Solunar windows, real-time ranking of 10 target species, UNESCO OBIS species
  records (24 h cache) and Andalusian fishing rules.
- Interface in **7 languages (RU/ES/EN/DE/FR/DA/ZH)**, units °C·km/h·hPa ↔ °F·knots·mmHg,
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

---

## RU

**Benajarafe Terminal** — автономный однофайловый (`index.html`) метеорологический,
морской и климатологический терминал для поселения **Бенахарафе** (муниципалитет Vélez-Málaga,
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
- **Карта облачности и фронтов**: сетка 3×3 (9 точек) одним multi-point запросом
  с 4 полями, последовательная загрузка после основных (+450 мс), `referrerPolicy: no-referrer`,
  кэш в localStorage на 30 минут и одноточечный резерв при лимитах; подложка Esri Dark Gray,
  билинейная интерполяция поля облачности, ветровые частицы, таймлайн +48 ч с проигрыванием,
  слои «облака / нижний ярус / осадки», оффлайн-контур берега.
- **Агро- и эко-мониторинг**: European AQI, PM10/PM2.5, пыль Сахары (калима), пыльца оливы
  и злаков, ET₀ и комфорт субтропических культур (авокадо, манго, олива).
- **Климатологический архив**: нормы 12 месяцев с наложением прогноза.
- **What-If Lab**: слайдеры ветра, температуры, пыли и волн для тестов сценариев.
- **Звук прибоя и ветра** на Web Audio API, синхронный с реальной высотой волн.
- **Нативные виджеты Android**: три размера (2×1 «Компактный», 4×1 «Полоса»,
  4×2 «Прогноз») с ветром Аксаркии и температурой воды Альборана; оффлайн —
  последние сохранённые значения.
- **Вкладка рыбалки (Бенахарафе – Чилчес)**: живой индекс клёва с 48-часовым
  графиком и Solunar-окнами, рейтинг 10 видов в реальном времени, фиксации OBIS
  (кэш 24 ч) и правила рыболова Андалусии.
- Интерфейс на **7 языках (RU/ES/EN/DE/FR/DA/ZH)**, единицы °C·км/ч·гПа ↔ °F·узлы·мм рт. ст.,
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

## ES

**Benajarafe Terminal** es un terminal meteorológico, marino y climático autónomo en un
solo archivo (`index.html`) para la aldea de **Benajarafe** (Vélez-Málaga, Axarquía,
Málaga, España). Sin frameworks, bundlers ni CDNs: HTML + CSS + Vanilla JS puro
(Canvas 2D, Web Audio API, SVG, Fetch API, LocalStorage).

### Funciones

- **Pronóstico en vivo de Open-Meteo** (APIs abiertas sin clave): condiciones actuales,
  14 días por horas y por día, salida y puesta del sol, índice UV con tiempo seguro
  de exposición para 4 fototipos de piel.
- **Mar de Alborán**: altura y período de olas, swelling, temperatura del mar,
  corrientes, bandera de playa automática (verde/amarilla/roja) con recomendaciones
  para baño, SUP, kayak y pesca desde la orilla; distintivo `AVISO COSTERO: MAREJADA
  EN ALBORÁN` cuando las olas superan 1,5 m.
- **Detector de vientos locales de la Axarquía**: Terral (foehn seco), Levante (bruma
  marina), Poniente (brisa oceánica), brisa marina y calma — con índice de carga de
  incendios/calor.
- **Mapa de nubosidad y frentes**: rejilla 3×3 (9 puntos) en una sola consulta
  multi-punto con 4 campos, carga secuencial tras las peticiones principales
  (retraso 450 ms), `referrerPolicy: no-referrer`, caché de 30 minutos en
  localStorage y reserva de un solo punto ante límites; fondo Esri Dark Gray,
  interpolación bilineal del campo de nubes, partículas de viento, línea de tiempo
  +48 h con reproducción, capas (todas las nubes / nivel bajo / precipitación) y
  contorno costero vectorial sin conexión.
- **Monitoreo agro y ecológico**: European AQI, PM10/PM2.5, polvo sahariano (calima),
  polen de olivo y de gramíneas, ET₀ e índice de confort para cultivos subtropicales
  (aguacate, mango, olivo).
- **Archivo climático**: normales de 12 meses con superposición del pronóstico.
- **What-If Lab**: deslizadores de viento, temperatura, polvo y olas para probar escenarios.
- **Audio procedural de oleaje y viento** (Web Audio API) sincronizado con la altura real de las olas.
- **Widgets nativos de Android**: tres tamaños (2×1 compacto, 4×1 barra de información,
  4×2 tarjeta con pronóstico +3…+12 h), viento de la Axarquía y temperatura del mar de
  Alborán; sin conexión muestra los últimos valores guardados.
- **Pestaña de pesca (Benajarafe – Chilches)**: índice de picada en vivo con gráfico
  de 48 h y ventanas Solunar, ranking en tiempo real de 10 especies, registros OBIS
  (caché 24 h) y normas del pescador andaluz.
- Interfaz en **7 idiomas (RU/ES/EN/DE/FR/DA/ZH)**, unidades °C·km/h·hPa ↔ °F·nudos·mmHg,
  microzonas Costa (2 m) / Alto (145 m), temas Auto Sky / Dark Glass / High-Contrast.

### Uso

Abre `index.html` en cualquier navegador moderno, o usa la demo en vivo de arriba.
Sin internet el terminal muestra una notificación roja con el texto exacto del error;
el simulador climático existe solo como modo de prueba explícito.

### Fuentes de datos

- Clima: `api.open-meteo.com/v1/forecast` (zona horaria Europe/Madrid)
- Mar: `marine-api.open-meteo.com/v1/marine`
- Calidad del aire: `air-quality-api.open-meteo.com/v1/air-quality`
- Fondo del mapa: Esri World Dark Gray Base (sin clave)