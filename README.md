# Benajarafe Weather Station · Estación meteorológica de Benajarafe

## 📱 Download for Android (.apk) · Descargar para Android

**[⬇️ benajarafe-weather-v1.0.7.apk — direct download link · enlace directo](https://github.com/elatroniks-sudo/benajarafe-weather/releases/latest/download/benajarafe-weather-v1.0.7.apk)**

- **EN:** Signed release APK (Capacitor wrapper of the terminal, APK Signature Scheme v2/v3).
  Installs on Android 7.0+; allow "unknown sources" if prompted.
  Since v1.0.6 the app is signed with a new key (`release-v2.jks`, kept locally outside
  git): installations of v1.0.0–v1.0.5 must be uninstalled once before updating.
- **ES:** APK de release firmado (envoltura Capacitor del terminal, APK Signature Scheme v2/v3).
  Se instala en Android 7.0+; permite «orígenes desconocidos» si se pide.
  Desde v1.0.6 la app está firmada con una clave nueva (`release-v2.jks`, conservada en
  local fuera de git): las instalaciones v1.0.0–v1.0.5 deben desinstalarse una vez antes de actualizar.

[🟢 Live demo · Demo en vivo](https://elatroniks-sudo.github.io/benajarafe-weather/)

## 🖼 Showcase · Escaparate

<table align="center">
  <tr>
    <td align="center" width="50%">
      <a href="https://elatroniks-sudo.github.io/benajarafe-weather/"><img src="assets/qr/qr-web.png" width="180" alt="QR: web app (HTML)"></a><br>
      <b>Web App (HTML) · Versión web</b><br>
      <a href="https://elatroniks-sudo.github.io/benajarafe-weather/">elatroniks-sudo.github.io/benajarafe-weather</a>
    </td>
    <td align="center" width="50%">
      <a href="https://github.com/elatroniks-sudo/benajarafe-weather/releases/latest/download/benajarafe-weather-v1.0.7.apk"><img src="assets/qr/qr-apk.png" width="180" alt="QR: Android APK v1.0.7"></a><br>
      <b>Android app (Signed APK v1.0.7) · Aplicación Android (APK firmado v1.0.7)</b><br>
      <a href="https://github.com/elatroniks-sudo/benajarafe-weather/releases/latest/download/benajarafe-weather-v1.0.7.apk">⬇️ benajarafe-weather-v1.0.7.apk</a>
    </td>
  </tr>
</table>

<table width="100%">
  <tr>
    <td width="33%" align="center" valign="top"><img src="assets/screenshots/tile-1-hero.png" width="240" alt="Pantalla principal en español"><br><sub><i>Pantalla principal · Tiempo actual</i></sub></td>
    <td width="33%" align="center" valign="top"><img src="assets/screenshots/tile-2-wind-uv.png" width="240" alt="Vientos de la Axarquía y protección UV"><br><sub><i>Vientos de la Axarquía y protección UV</i></sub></td>
    <td width="33%" align="center" valign="top"><img src="assets/screenshots/tile-3-clouds.png" width="240" alt="Mapa de nubes y frentes (Torre Moya)"><br><sub><i>Mapa de nubes y frentes (Torre Moya)</i></sub></td>
  </tr>
  <tr>
    <td width="33%" align="center" valign="top"><img src="assets/screenshots/tile-4-pesca-chart.png" width="240" alt="Pesca: índice de picada y Solunar 48 h"><br><sub><i>Pesca: índice de picada y Solunar 48 h</i></sub></td>
    <td width="33%" align="center" valign="top"><img src="assets/screenshots/tile-5-pesca-fish.png" width="240" alt="Pesca: especies, cebo y tallas mínimas"><br><sub><i>Pesca: especies, cebo y tallas mínimas</i></sub></td>
    <td width="33%" align="center" valign="top"><img src="assets/screenshots/tile-6-agro-air.png" width="240" alt="Calidad del aire, calima y monitorización agro"><br><sub><i>Calidad del aire, calima y monitorización agro</i></sub></td>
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

---

## DE

**Benajarafe Terminal** ist ein eigenständiges Terminal in einer einzigen Datei (`index.html`)
für Meteorologie, Meer und Klima des Dorfes **Benajarafe** (Vélez-Málaga, Axarquía, Málaga,
Spanien). Ohne Frameworks, Bundler oder CDNs: reines HTML + CSS + Vanilla JS
(Canvas 2D, Web Audio API, SVG, Fetch API, LocalStorage).

### Funktionen

- **Live-Prognose von Open-Meteo** (schlüssellose offene APIs): aktuelle Bedingungen,
  14 Tage stündlich und täglich, Sonnenauf- und -untergang, UV-Index mit sicherer
  Sonnenzeit für 4 Hauttypen.
- **Meer von Alborán**: Wellenhöhe und -periode, Swell, Wassertemperatur, Strömungen,
  automatische Strandflagge (grün/gelb/rot) mit Empfehlung für Baden, SUP, Kajak und
  Angeln an der Küste; `AVISO COSTERO: MAREJADA EN ALBORÁN`-Badge bei Wellen über 1,5 m.
- **Lokaler Wind-detektor der Axarquía**: Terral (trockener Föhn), Levante (feuchte
  Onshore-Brise), Poniente (Ozeanbrise), Seewind und Flaute — mit Feuer-/Hitzelast-Index.
- **Karte der Wolken und Fronten**: 3×3-Punkteraster (9 Punkte) in einer einzigen
  Multi-Punkt-Anfrage mit 4 Feldern, sequenzieller Abruf nach den Hauptanfragen
  (450 ms Verzögerung), `referrerPolicy: no-referrer`, 30-Minuten-LocalStorage-Cache und
  Einzelpunkt-Fallback bei Limits; Esri-Dark-Gray-Basemap, bilineare Interpolation des
  Wolkenfelds, Windpartikel, +48 h-Zeitachse mit Wiedergabe, Ebenen (alle Wolken /
  Unterlage / Niederschlag), Offline-Küstenlinie als Vektor.
- **Agro- und Öko-Monitoring**: European AQI, PM10/PM2.5, Saharastaub (Calima),
  Oliven- und Gräserpollen, ET₀ und Komfortindex für subtropische Kulturen
  (Avocado, Mango, Olive).
- **Klimaatlas**: 12-Monats-Normalen mit Prognose-Überlagerung.
- **What-If-Lab**: Schieberegler für Wind, Temperatur, Staub und Wellen zur Szenarioprüfung.
- **Prozedurales Surfr- und Wind-Audio** (Web Audio API) synchron zur echten Wellenhöhe.
- **Native Android-Home-Widgets**: drei Größen (2×1 kompakt, 4×1 Infoleiste, 4×2 Karte mit
  +3…+12 h-Prognose), Axarquía-Wind und Alborán-Messtemperatur; offline werden die zuletzt
  gespeicherten Werte angezeigt.
- **Angelprognose-Tab (Benajarafe – Chilches)**: Live-Bissindex mit 48-h-Chart und
  Solunar-Fenstern, Echtzeit-Ranking von 10 Zielfischen, OBIS-Artenfunde (24-h-Cache) und
  andalusische Angelregeln.
- Oberfläche in **7 Sprachen (RU/ES/EN/DE/FR/DA/ZH)**, Einheiten °C·km/h·hPa ↔ °F·Knoten·mmHg,
  Mikrozonaden Costa (2 m) / Alto (145 m), Themen Auto Sky / Dark Glass / High-Contrast.

### Nutzung

Öffne `index.html` in einem modernen Browser — oder nutze die Live-Demo oben.
Ohne Internet zeigt das Terminal eine rote Meldung mit dem exakten Fehler text;
der Klimasimulator existiert nur als expliziter Testmodus.

### Datenquellen

- Wetter: `api.open-meteo.com/v1/forecast` (Zeitzone Europe/Madrid)
- Meer: `marine-api.open-meteo.com/v1/marine`
- Luftqualität: `air-quality-api.open-meteo.com/v1/air-quality`
- Kartenhintergrund: Esri World Dark Gray Base (ohne Schlüssel)

---

## FR

**Benajarafe Terminal** est un terminal météorologique, marin et climatique autonome
dans un seul fichier (`index.html`) pour le village de **Benajarafe** (Vélez-Málaga,
Axarquía, Málaga, Espagne). Sans frameworks, bundlers ni CDN : HTML + CSS + Vanilla JS pur
(Canvas 2D, Web Audio API, SVG, Fetch API, LocalStorage).

### Fonctions

- **Prévision en direct Open-Meteo** (APIs ouvertes sans clé) : conditions actuelles,
  14 jours par heure et par jour, lever et coucher du soleil, indice UV avec temps
  d'exposition sûr pour 4 phototypes de peau.
- **Mer d'Alborán** : hauteur et période des vagues, houle, température de la mer,
  courants, drapeau de plage automatique (vert/jaune/rouge) avec recommandations pour
  la baignade, le SUP, le kayak et la pêche depuis la rive ; badge `AVISO COSTERO:
  MAREJADA EN ALBORÁN` quand les vagues dépassent 1,5 m.
- **Détecteur de vents locaux de l'Axarquía** : Terral (foehn sec), Levante (embruns
  marins), Poniente (brise océanique), brise marine et calme — avec indice de charge
  d'incendie et de chaleur.
- **Carte de couverture nuageuse et fronts** : grille 3×3 (9 points) en une seule
  requête multi-point avec 4 champs, chargement séquentiel après les requêtes
  principales (retard de 450 ms), `referrerPolicy: no-referrer`, cache de 30 minutes en
  localStorage et repli sur un seul point en cas de limite ; fond Esri Dark Gray,
  interpolation bilinéaire du champ de nuages, particules de vent, chrono +48 h avec
  lecture, couches (tous nuages / niveau bas / précipitations) et contour côtier
  vectoriel hors ligne.
- **Suivi agro et écologique** : European AQI, PM10/PM2.5, poussière saharienne
  (calima), pollen d'olivier et de graminées, ET₀ et indice de confort pour cultures
  subtropicales (avocat, mangue, olivier).
- **Archives climatiques** : normales de 12 mois avec superposition de la prévision.
- **What-If Lab** : curseurs vent, température, poussière et vagues pour tester des scénarios.
- **Audio procédural de houle et de vent** (Web Audio API) synchronisé à la hauteur réelle des vagues.
- **Widgets natifs Android** : trois tailles (2×1 compact, 4×1 barre d'informations,
  4×2 carte avec prévision +3…+12 h), vent de l'Axarquía et température de la mer
  d'Alborán ; hors connexion affiche les dernières valeurs enregistrées.
- **Onglet pêche (Benajarafe – Chilches)** : indice de morsure en direct avec graphique
  48 h et fenêtres Solunar, classement en temps réel de 10 espèces, relevés OBIS
  (cache 24 h) et règles du pêcheur andalou.
- Interface en **7 langues (RU/ES/EN/DE/FR/DA/ZH)**, unités °C·km/h·hPa ↔ °F·nœuds·mmHg,
  microzones Costa (2 m) / Alto (145 m), thèmes Auto Sky / Dark Glass / High-Contrast.

### Utilisation

Ouvre `index.html` dans un navigateur moderne, ou utilise la démo en direct ci-dessus.
Sans Internet le terminal affiche une notification rouge avec le texte exact de l'erreur ;
le simulateur climatique n'existe que comme mode de test explicite.

### Sources de données

- Météo : `api.open-meteo.com/v1/forecast` (fuseau Europe/Madrid)
- Mer : `marine-api.open-meteo.com/v1/marine`
- Qualité de l'air : `air-quality-api.open-meteo.com/v1/air-quality`
- Fond de carte : Esri World Dark Gray Base (sans clé)

---

## DA

**Benajarafe Terminal** er en selvstændig meteorologisk, maritim og klimaterminal i én
eneste fil (`index.html`) til landsbyen **Benajarafe** (Vélez-Málaga, Axarquía, Málaga,
Spanien). Uden frameworks, bundlere eller CDNs: ren HTML + CSS + Vanilla JS
(Canvas 2D, Web Audio API, SVG, Fetch API, LocalStorage).

### Funktioner

- **Live-varsel fra Open-Meteo** (nøglefri åbne APIs): aktuelle forhold, 14 dage
  timevis og dagligt, solop- og solnedgang, UV-indeks med sikker soltid for 4 hudtyper.
- **Alborán-havet**: bølgehøjde og -periode, swell, havtemperatur, strøm, automatisk
  strandflag (grøn/gul/rød) med anbefalinger til badning, SUP, kajak og kystfiskeri;
  `AVISO COSTERO: MAREJADA EN ALBORÁN`-badge når bølger overstiger 1,5 m.
- **Detektor for lokale vinde i Axarquía**: Terral (tør fohn), Levante (fugtig
  landbrise), Poniente (havsbrise), søbrise og stilde — med brand-/hedelast-indeks.
- **Skydækket og frontkort**: 3×3-punktrute (9 punkter) i én multi-point-forespørgsel
  med 4 felter, sekventiel indlæsning efter de primære (+450 ms),
  `referrerPolicy: no-referrer`, 30-minutters localStorage-cache og punktfallback ved
  grænser; Esri Dark Gray-basemap, bilineær interpolation af skyfeltet, vindpartikler,
  +48 t-tidslinje med afspilning, lag (alle skyer / lavt niveau / nedbør),
  offline kontur af kysten.
- **Agro- og økoområdestyring**: European AQI, PM10/PM2.5, sahara-støv (calima),
  oliven- og græsser-pollen, ET₀ og komfort-indeks for subtropiske afgrøder
  (avocado, mango, oliven).
- **Klimaarkiv**: 12-måneders normaler med fremskrivningsoverlejring.
- **What-If Lab**: skydere for vind, temperatur, støv og bølger til scenariotest.
- **Procedural bølge- og vindlyd** (Web Audio API) synkroniseret med reel bølgehøjde.
- **Native Android-hjemmeskærms-widgets**: tre størrelser (2×1 kompakt, 4×1
  informationslinje, 4×2 kort med +3…+12 t-varsel), Axarquía-vind og
  Alborán-havtemperatur; offline vises de sidste gemte værdier.
- **Fiskeri-fane (Benajarafe – Chilches)**: live bid-index med 48-t-graf og
  Solunar-vinduer, realtidsrangering af 10 målfisk, OBIS-artsfund (24-t-cache) og
  andalusiske fiskereregler.
- Grænseflade på **7 sprog (RU/ES/EN/DE/FR/DA/ZH)**, enheder °C·km/t·hPa ↔ °F·knob·mmHg,
  mikrozonar Costa (2 m) / Alto (145 m), temaer Auto Sky / Dark Glass / High-Contrast.

### Brug

Åbn `index.html` i en moderne browser — eller brug live-demoen ovenfor.
Uden internet viser terminalen en rød meddelelse med den nøjagtige fejltekst;
klimasimulatoren findes kun som eksplicit testtilstand.

### Datakilder

- Vejr: `api.open-meteo.com/v1/forecast` (tidszone Europe/Madrid)
- Hav: `marine-api.open-meteo.com/v1/marine`
- Luftkvalitet: `air-quality-api.open-meteo.com/v1/air-quality`
- Kortbaggrund: Esri World Dark Gray Base (uden nøgle)

---

## ZH

**Benajarafe Terminal** 是一个自包含单文件（`index.html`）气象、海洋与气候终端，
面向**贝纳哈拉费**村（西班牙 Málaga 省 Axarquía，Vélez-Málaga）。
无框架、无打包器、无 CDN：纯 HTML + CSS + Vanilla JS
（Canvas 2D、Web Audio API、SVG、Fetch API、LocalStorage）。

### 功能

- **Open-Meteo 实时预报**（免密钥开放 API）：当前天气、14 天逐时与逐日、
  日出日落、紫外线指数及 4 种肤质的安全日晒时间。
- **阿尔沃兰海**：浪高与周期、涌浪、海表温度、洋流，自动海滩旗（绿/黄/红）
  及游泳、SUP、皮划艇与岸钓建议；浪高超过 1.5 米时显示
  `AVISO COSTERO: MAREJADA EN ALBORÁN` 徽章。
- **Axarquía 本地风检测**：Terral（干性焚风）、Levante（湿润向岸风）、
  Poniente（海洋微风）、海陆风与静风——附火灾/热负荷指数。
- **云量与锋面地图**：3×3 点阵（9 点）单次多点请求 4 个场，主请求后顺序加载
  （+450 毫秒），`referrerPolicy: no-referrer`，localStorage 30 分钟缓存，
  受限单点回退；Esri Dark Gray 底图、云场双线性插值、风粒子、+48 小时时间轴
  与播放、图层（全部云/低层/降水）、离线海岸线。
- **农业与生态监测**：European AQI、PM10/PM2.5、撒哈拉尘埃（calima）、
  橄榄与禾草花粉、ET₀ 与亚热带作物（牛油果、芒果、橄榄）舒适度指数。
- **气候档案**：12 个月 normals 与预报叠加。
- **What-If Lab**：风、温度、尘埃、浪高滑块情景测试。
- **程序化浪声与风声**（Web Audio API），与真实浪高同步。
- **原生 Android 主屏小组件**：三种尺寸（2×1 紧凑、4×1 信息条、4×2 卡片含
  +3…+12 小时预报），Axarquía 风与阿尔沃兰海温；离线显示最近保存值。
- **钓鱼页（Benajarafe – Chilches）**：实时咬钩指数与 48 小时图表及 Solunar
  窗口，10 种目标鱼实时排名，UNESCO OBIS 物种记录（24 小时缓存），
  安达卢西亚钓鱼规则。
- 界面支持 **7 种语言（RU/ES/EN/DE/FR/DA/ZH）**，单位 °C·km/h·hPa ↔ °F·节·mmHg，
  微区 Costa (2 m) / Alto (145 m)，主题 Auto Sky / Dark Glass / High-Contrast。

### 运行

在任何现代浏览器中打开 `index.html`——或使用上面的在线演示。
无网络时终端显示红色通知与确切错误文本；气候模拟器仅作为显式测试模式存在。

### 数据源

- 天气：`api.open-meteo.com/v1/forecast`（时区 Europe/Madrid）
- 海洋：`marine-api.open-meteo.com/v1/marine`
- 空气质量：`air-quality-api.open-meteo.com/v1/air-quality`
- 地图底图：Esri World Dark Gray Base（无密钥）