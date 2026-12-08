# Benajarafe Weather Station · Estación meteorológica de Benajarafe

## 📱 Download for Android (.apk) · Descargar para Android

**[⬇️ benajarafe-weather-v1.0.12.apk — direct download link · enlace directo](https://github.com/elatroniks-sudo/benajarafe-weather/releases/latest/download/benajarafe-weather-v1.0.12.apk)**

- **EN:** Signed release APK (Capacitor wrapper of the terminal, APK Signature Scheme v2/v3).
  Installs on Android 7.0+; allow "unknown sources" if prompted.
  Since v1.0.6 the app is signed with a new key (`release-v2.jks`, kept locally outside
  git): installations of v1.0.0–v1.0.5 must be uninstalled once before updating.
- **ES:** APK de release firmado (envoltura Capacitor del terminal, APK Signature Scheme v2/v3).
  Se instala en Android 7.0+; permite «orígenes desconocidos» si se pide.
  Desde v1.0.6 la app está firmada con una clave nueva (`release-v2.jks`, conservada en
  local fuera de git): las instalaciones v1.0.0–v1.0.5 deben desinstalarse una vez antes de actualizar.

[🟢 Live demo · Demo en vivo](https://elatroniks-sudo.github.io/benajarafe-weather/)

## 🌍 Multilanguage support · Soporte multilingüe

**Multilanguage support: ES / EN / DE / DA / FR / IT / 中文 / RU / العربية**

- **EN — 9 languages**, switchable from the header (button order `ES | EN | DE | DA | FR | IT | 中文 | RU | العربية`),
  default **ES**; the choice is stored in LocalStorage. Units (°C·km/h·hPa ↔ °F·knots·mmHg),
  months, WMO codes, wind classes and even the native Android widget labels are localized.
- **EN — Arabic (`العربية`) ships full RTL support:** `<html dir="rtl">` mirrors the whole layout, panels and buttons, while the canvas cloud map, the wind compass, the charts and all numeric values stay LTR islands (`direction: ltr` + `unicode-bidi: isolate`) — so dates like `2025-12-25` and readings never render reversed.
- **ES — 9 idiomas**, conmutable desde la cabecera (orden de botones
  `ES | EN | DE | DA | FR | IT | 中文 | RU | العربية`), por defecto **es**; las unidades (°C·km/h·hPa ↔
  °F·nudos·mmHg), los meses, los códigos WMO, las clases de viento y hasta las etiquetas de los
  widgets nativos de Android están traducidas.
- **ES — Árabe (`العربية`) con soporte RTL completo:** `<html dir="rtl">` refleja todo el diseño, paneles y botones, mientras el mapa de nubes en canvas, la brújula del viento, las gráficas y todos los valores numéricos permanecen como islas LTR (`direction: ltr` + `unicode-bidi: isolate`): las fechas como `2025-12-25` nunca se invierten.
- **IT — 9 lingue**, selezionabili dall’intestazione (ordine dei pulsanti `ES | EN | DE | DA | FR | IT | 中文 | RU | العربية`),
  predefinito **es**; la scelta resta in LocalStorage. Unità (°C·km/h·hPa ↔ °F·nodi·mmHg),
  mesi, codici WMO, classi di vento e persino le etichette dei widget Android sono tradotte.
- **IT — Arabo (`العربية`) con supporto RTL completo:** `<html dir="rtl">` specchia l’intero layout, i pannelli e i pulsanti, mentre la mappa delle nubi su canvas, la bussola del vento, i grafici e tutti i valori numerici restano isolotti LTR (`direction: ltr` + `unicode-bidi: isolate`): le date come `2025-12-25` non si invertono mai.

## 🖼 Showcase · Escaparate

<table align="center">
  <tr>
    <td align="center" width="50%">
      <a href="https://elatroniks-sudo.github.io/benajarafe-weather/"><img src="assets/qr/qr-web.png" width="180" alt="QR: web app (HTML)"></a><br>
      <b>Web App (HTML) · Versión web</b><br>
      <a href="https://elatroniks-sudo.github.io/benajarafe-weather/">elatroniks-sudo.github.io/benajarafe-weather</a>
    </td>
    <td align="center" width="50%">
      <a href="https://github.com/elatroniks-sudo/benajarafe-weather/releases/latest/download/benajarafe-weather-v1.0.12.apk"><img src="assets/qr/qr-apk.png" width="180" alt="QR: Android APK v1.0.12"></a><br>
      <b>Android app (Signed APK v1.0.12) · Aplicación Android (APK firmado v1.0.12)</b><br>
      <a href="https://github.com/elatroniks-sudo/benajarafe-weather/releases/latest/download/benajarafe-weather-v1.0.12.apk">⬇️ benajarafe-weather-v1.0.12.apk</a>
    </td>
  </tr>
</table>

<table width="100%">
  <tr>
    <td width="33%" align="center" valign="top"><img src="assets/screenshots/tile-1-hero.png" width="240" alt="Pantalla principal en español"><br><sub><i>Pantalla principal · tiempo actual, LIVE API y 3 microzonas</i></sub></td>
    <td width="33%" align="center" valign="top"><img src="assets/screenshots/tile-2-wind-uv.png" width="240" alt="Vientos de la Axarquía y protección UV"><br><sub><i>Vientos de la Axarquía (brújula) y protección UV</i></sub></td>
    <td width="33%" align="center" valign="top"><img src="assets/screenshots/tile-3-clouds.png" width="240" alt="Mapa de nubes y frentes (Torre Moya)"><br><sub><i>Mapa de nubes y frentes (Torre Moya)</i></sub></td>
  </tr>
  <tr>
    <td width="33%" align="center" valign="top"><img src="assets/screenshots/tile-4-pesca-chart.png" width="240" alt="Pesca: índice de picada y Solunar 48 h"><br><sub><i>Pesca: índice de picada en vivo y Solunar 48 h</i></sub></td>
    <td width="33%" align="center" valign="top"><img src="assets/screenshots/tile-5-obis-latin.png" width="240" alt="OBIS: registros científicos con nombres latinos originales"><br><sub><i>OBIS: especies con nombres científicos latinos originales</i></sub></td>
    <td width="33%" align="center" valign="top"><img src="assets/screenshots/tile-6-agro-air.png" width="240" alt="Calidad del aire, calima y monitorización agro"><br><sub><i>Calidad del aire, calima y monitorización agro</i></sub></td>
  </tr>
</table>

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
- **Audio procedural de oleaje y viento** (Web Audio API) sincronizado con la altura real de las olas.
- **Widgets nativos de Android**: tres tamaños (2×1 compacto, 4×1 barra de información,
  4×2 tarjeta con pronóstico +3…+12 h), viento de la Axarquía y temperatura del mar de
  Alborán; sin conexión muestra los últimos valores guardados.
- **Pestaña de pesca (Benajarafe – Chilches)**: índice de picada en vivo con gráfico
  de 48 h y ventanas Solunar, ranking en tiempo real de 10 especies y normas del
  pescador andaluz.
- **Registros científicos UNESCO OBIS**: la lista de especies del sector procede de la
  base abierta OBIS con sus **nombres científicos latinos originales** (cursiva, isla LTR),
  filtrada a especies concretas (rango *Species*, sin géneros ni familias), con número de
  registros y fecha de la última observación; caché de 24 h, orden por nº de registros.
- **Un único modo de datos honesto**: solo datos reales de Open-Meteo, nunca un simulador;
  el distintivo y el inspector de telemetría indican si el flujo está en vivo, parcial o caído.
- Interfaz en **9 idiomas (ES / EN / DE / DA / FR / IT / 中文 / RU / العربية)**, el árabe con RTL
  completo e islas LTR para canvas, brújula, gráficas y números; unidades
  °C·km/h·hPa ↔ °F·nudos·mmHg, microzonas Costa (2 m) / Loma (50 m) / Alto (145 m),
  temas Auto Sky / Dark Glass / High-Contrast.

### Uso

Abre `index.html` en cualquier navegador moderno, o usa la demo en vivo de arriba.
Sin internet el terminal muestra una notificación roja con el texto exacto del error;
no existe modo demo sin conexión: el flujo es siempre el real.

### Fuentes de datos

- Clima: `api.open-meteo.com/v1/forecast` (zona horaria Europe/Madrid)
- Mar: `marine-api.open-meteo.com/v1/marine`
- Calidad del aire: `air-quality-api.open-meteo.com/v1/air-quality`
- Registros de especies: `api.obis.org/v3/checklist` + `api.obis.org/v3/occurrence` (UNESCO OBIS)
- Fondo del mapa: Esri World Dark Gray Base (sin clave)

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
- **Procedural surf and wind audio** (Web Audio API) synced to real wave height.
- **Native Android home widgets**: three sizes (2×1 compact, 4×1 info bar, 4×2 card
  with +3…+12 h forecast), Axarquía wind and Alborán sea temperature; offline shows
  the last saved values.
- **Fishing forecast tab (Benajarafe – Chilches)**: live bite index with a 48 h chart
  and Solunar windows, real-time ranking of 10 target species and Andalusian fishing rules.
- **UNESCO OBIS science records**: the sector's species list comes from the open OBIS
  database with its **original Latin scientific names** (italic, LTR-isolated), filtered
  to concrete species only (rank *Species* — no genera or families), with record counts
  and the latest observation date; 24 h cache, sorted by number of records.
- **One honest data mode**: only real Open-Meteo data, never a simulator — the badge and
  the telemetry inspector state plainly whether the feed is live, partial or failed.
- Interface in **9 languages (ES / EN / DE / DA / FR / IT / 中文 / RU / العربية)**, Arabic with full
  RTL layout and LTR islands for canvas, compass, charts and numbers; units
  °C·km/h·hPa ↔ °F·knots·mmHg, microzones Costa (2 m) / Loma (50 m) / Alto (145 m),
  themes Auto Sky / Dark Glass / High-Contrast.

### Run

Open `index.html` in any modern browser — or use the live demo above.
Without internet the terminal shows a red notification with the exact error text;
there is no offline demo mode — the feed is always the real one.

### Data sources

- Weather: `api.open-meteo.com/v1/forecast` (timezone Europe/Madrid)
- Marine: `marine-api.open-meteo.com/v1/marine`
- Air quality: `air-quality-api.open-meteo.com/v1/air-quality`
- Species records: `api.obis.org/v3/checklist` + `api.obis.org/v3/occurrence` (UNESCO OBIS)
- Map basemap: Esri World Dark Gray Base (keyless)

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
- **Prozedurales Surfr- und Wind-Audio** (Web Audio API) synchron zur echten Wellenhöhe.
- **Native Android-Home-Widgets**: drei Größen (2×1 kompakt, 4×1 Infoleiste, 4×2 Karte mit
  +3…+12 h-Prognose), Axarquía-Wind und Alborán-Messtemperatur; offline werden die zuletzt
  gespeicherten Werte angezeigt.
- **Angelprognose-Tab (Benajarafe – Chilches)**: Live-Bissindex mit 48-h-Chart und
  Solunar-Fenstern, Echtzeit-Ranking von 10 Zielfischen und andalusische Angelregeln.
- **UNESCO-OBIS-Forschungsfunde**: Die Artenliste des Sektors stammt aus der offenen
  OBIS-Datenbank mit ihren **originalen lateinischen wissenschaftlichen Namen**
  (Kursiv, LTR-Insel), gefiltert auf konkrete Arten (Rang *Species*, ohne Gattungen und
  Familien), mit Fundzahlen und Datum der letzten Beobachtung; 24-h-Cache, Sortierung
  nach Fundanzahl.
- **Ein ehrlicher Datenmodus**: nur echte Open-Meteo-Daten, niemals ein Simulator; Badge
  und Telemetrie-Inspector zeigen klar, ob der Live-Stream läuft, teilweise oder ausfällt.
- Oberfläche in **9 Sprachen (ES / EN / DE / DA / FR / IT / 中文 / RU / العربية)**, Arabisch mit
  vollständigem RTL und LTR-Inseln für Canvas, Kompass, Charts und Zahlen; Einheiten
  °C·km/h·hPa ↔ °F·Knoten·mmHg, Mikrozonaden Costa (2 m) / Loma (50 m) / Alto (145 m),
  Themen Auto Sky / Dark Glass / High-Contrast.

### Nutzung

Öffne `index.html` in einem modernen Browser — oder nutze die Live-Demo oben.
Ohne Internet zeigt das Terminal eine rote Meldung mit dem exakten Fehler text;
einen Offline-Demomodus gibt es nicht — der Datenstrom ist immer der echte.

### Datenquellen

- Wetter: `api.open-meteo.com/v1/forecast` (Zeitzone Europe/Madrid)
- Meer: `marine-api.open-meteo.com/v1/marine`
- Luftqualität: `air-quality-api.open-meteo.com/v1/air-quality`
- Artenfunde: `api.obis.org/v3/checklist` + `api.obis.org/v3/occurrence` (UNESCO OBIS)
- Kartenhintergrund: Esri World Dark Gray Base (ohne Schlüssel)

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
- **Procedural bølge- og vindlyd** (Web Audio API) synkroniseret med reel bølgehøjde.
- **Native Android-hjemmeskærms-widgets**: tre størrelser (2×1 kompakt, 4×1
  informationslinje, 4×2 kort med +3…+12 t-varsel), Axarquía-vind og
  Alborán-havtemperatur; offline vises de sidste gemte værdier.
- **Fiskeri-fane (Benajarafe – Chilches)**: live bid-index med 48-t-graf og
  Solunar-vinduer, realtidsrangering af 10 målfisk og andalusiske fiskereregler.
- **UNESCO OBIS-forskningsfund**: sektorens artsliste kommer fra den åbne OBIS-database
  med sine **originale latinske videnskabelige navne** (kursiv, LTR-ø), filtreret til
  konkrete arter (rang *Species*, ingen slægter eller familier), med fundtal og dato for
  sidste observation; 24-t-cache, sortering efter antal fund.
- **Én ærlig datatilstand**: kun rigtige Open-Meteo-data, aldrig en simulator; badge og
  telemetri-inspektor viser klart, om strømmen er live, delvis eller fejler.
- Grænseflade på **9 sprog (ES / EN / DE / DA / FR / IT / 中文 / RU / العربية)**, arabisk med fuld
  RTL og LTR-øer til canvas, kompas, grafer og tal; enheder °C·km/t·hPa ↔ °F·knob·mmHg,
  mikrozonar Costa (2 m) / Loma (50 m) / Alto (145 m), temaer Auto Sky / Dark Glass /
  High-Contrast.

### Brug

Åbn `index.html` i en moderne browser — eller brug live-demoen ovenfor.
Uden internet viser terminalen en rød meddelelse med den nøjagtige fejltekst;
der findes ingen offline-demotilstand — strømmen er altid den rigtige.

### Datakilder

- Vejr: `api.open-meteo.com/v1/forecast` (tidszone Europe/Madrid)
- Hav: `marine-api.open-meteo.com/v1/marine`
- Luftkvalitet: `air-quality-api.open-meteo.com/v1/air-quality`
- Artsfund: `api.obis.org/v3/checklist` + `api.obis.org/v3/occurrence` (UNESCO OBIS)
- Kortbaggrund: Esri World Dark Gray Base (uden nøgle)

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
  principales (retard 450 ms), `referrerPolicy: no-referrer`, cache de 30 minutes en
  localStorage et repli sur un seul point en cas de limite ; fond Esri Dark Gray,
  interpolation bilinéaire du champ de nuages, particules de vent, chrono +48 h avec
  lecture, couches (tous nuages / niveau bas / précipitations) et contour côtier
  vectoriel hors ligne.
- **Suivi agro et écologique** : European AQI, PM10/PM2.5, poussière saharienne
  (calima), pollen d'olivier et de graminées, ET₀ et indice de confort pour cultures
  subtropicales (avocat, mangue, olivier).
- **Archives climatiques** : normales de 12 mois avec superposition de la prévision.
- **Audio procédural de houle et de vent** (Web Audio API) synchronisé à la hauteur réelle des vagues.
- **Widgets natifs Android** : trois tailles (2×1 compact, 4×1 barre d'informations,
  4×2 carte avec prévision +3…+12 h), vent de l'Axarquía et température de la mer
  d'Alborán ; hors connexion affiche les dernières valeurs enregistrées.
- **Onglet pêche (Benajarafe – Chilches)** : indice de morsure en direct avec graphique
  48 h et fenêtres Solunar, classement en temps réel de 10 espèces et règles du
  pêcheur andalou.
- **Relevés scientifiques UNESCO OBIS** : la liste des espèces du secteur vient de la
  base ouverte OBIS avec ses **noms scientifiques latins originaux** (italique, îlot LTR),
  filtrée aux espèces concrètes (rang *Species*, sans genres ni familles), avec nombre de
  relevés et date de la dernière observation ; cache 24 h, tri par nombre de relevés.
- **Un seul mode de données honnête** : uniquement des données Open-Meteo réelles, jamais
  un simulateur ; le badge et l'inspecteur de télémétrie indiquent si le flux est en
  direct, partiel ou en échec.
- Interface en **9 langues (ES / EN / DE / DA / FR / IT / 中文 / RU / العربية)**, l'arabe avec RTL
  complet et îlots LTR pour le canvas, la boussole, les graphiques et les chiffres ;
  unités °C·km/h·hPa ↔ °F·nœuds·mmHg, microzones Costa (2 m) / Loma (50 m) / Alto (145 m),
  thèmes Auto Sky / Dark Glass / High-Contrast.

### Utilisation

Ouvre `index.html` dans un navigateur moderne, ou utilise la démo en direct ci-dessus.
Sans Internet le terminal affiche une notification rouge avec le texte exact de l'erreur ;
il n'existe aucun mode démo hors ligne : le flux est toujours le réel.

### Sources de données

- Météo : `api.open-meteo.com/v1/forecast` (fuseau Europe/Madrid)
- Mer : `marine-api.open-meteo.com/v1/marine`
- Qualité de l'air : `air-quality-api.open-meteo.com/v1/air-quality`
- Relevés d'espèces : `api.obis.org/v3/checklist` + `api.obis.org/v3/occurrence` (UNESCO OBIS)
- Fond de carte : Esri World Dark Gray Base (sans clé)

---

## IT

**Benajarafe Terminal** è un terminale meteorologico, marino e climatico autonomo in un
solo file (`index.html`) per il villaggio di **Benajarafe** (Vélez-Málaga, Axarquía,
Málaga, Spagna). Senza framework, bundler o CDN: HTML + CSS + Vanilla JS puro
(Canvas 2D, Web Audio API, SVG, Fetch API, LocalStorage).

### Funzioni

- **Previsione in tempo reale Open-Meteo** (API aperte senza chiave): condizioni attuali,
  14 giorni per ore e per giorno, alba e tramonto, indice UV con tempo di esposizione
  sicuro per 4 fototipi di pelle.
- **Mare di Alborán**: altezza e periodo delle onde, onda lunga, temperatura dell’acqua,
  correnti, semaforo della spiaggia automatico (verde/giallo/rosso) con consigli per
  nuoto, SUP, kayak e pesca dalla riva; badge `AVISO COSTERO: MAREJADA EN ALBORÁN`
  quando le onde superano 1,5 m.
- **Rilevatore dei venti locali dell’Axarquía**: Terral (foehn secco), Levante (onshore
  umido), Poniente (brezza oceanica), brezza marina e calma — con indice di carico di
  incendio e calore.
- **Mappa delle nubi e dei fronti**: griglia 3×3 (9 punti) in un’unica richiesta
  multi-punto con 4 campi, caricamento sequenziale dopo le richieste principali
  (ritardo 450 ms), `referrerPolicy: no-referrer`, cache di 30 minuti in localStorage
  e riserva a punto singolo in caso di limiti; sfondo Esri Dark Gray, interpolazione
  bilineare del campo delle nubi, particelle di vento, linea del tempo +48 h con
  riproduzione, livelli (tutte le nuvole / nubi basse / precipitazioni) e linea di
  costa vettoriale offline.
- **Monitoraggio agro e ambientale**: European AQI, PM10/PM2.5, polvere sahariana
  (calima), polline di olivo e graminacee, ET₀ e indice di comfort per colture
  subtropicali (avocado, mango, olivo).
- **Archivio climatico**: normali di 12 mesi con sovrapposizione della previsione.
- **Audio procedurale di mare e vento** (Web Audio API) sincronizzato con l’altezza reale delle onde.
- **Widget nativi Android**: tre formati (2×1 compatto, 4×1 barra info, 4×2 scheda con
  previsione +3…+12 h), vento dell’Axarquía e temperatura del mare di Alborán; offline
  mostra gli ultimi valori salvati.
- **Scheda della pesca (Benajarafe – Chilches)**: indice di abboccata in tempo reale con
  grafico a 48 h e finestre solunari (Picco principale / Picco secondario), classifica in
  tempo reale di 10 specie — nome italiano e spagnolo di mercato, come «Orata (Dorada)» —
  esche, tecniche e normativa di pesca dell’Andalusia.
- **Registrazioni scientifiche UNESCO OBIS**: l’elenco delle specie del settore arriva dal
  database aperto OBIS con i **nomi scientifici latini originali** (corsivo, isolotto LTR),
  filtrato sulle sole specie concrete (rango *Species*, senza generi né famiglie), con
  numero di registrazioni e data dell’ultima osservazione; cache 24 h, ordinato per
  numero di registrazioni.
- **Una sola modalità dati, onesta**: solo dati reali di Open-Meteo, mai un simulatore —
  il badge e l’ispettore di telemetria dicono chiaramente se il flusso è live, parziale o
  in errore.
- Interfaccia in **9 lingue (ES / EN / DE / DA / FR / IT / 中文 / RU / العربية)**, arabo con
  RTL completo e isolotti LTR per canvas, bussola, grafici e numeri; unità
  °C·km/h·hPa ↔ °F·nodi·mmHg, microzone Costa (2 m) / Collina · Loma (50 m) / Alto (145 m),
  temi Auto Sky / Dark Glass / High-Contrast.

### Uso

Apri `index.html` in un browser moderno — oppure usa la demo live qui sopra.
Senza internet il terminale mostra una notifica rossa con il testo esatto dell’errore;
non esiste una modalità demo offline: il flusso è sempre quello reale.

### Fonti dei dati

- Meteo: `api.open-meteo.com/v1/forecast` (fuso Europe/Madrid)
- Mare: `marine-api.open-meteo.com/v1/marine`
- Qualità dell’aria: `air-quality-api.open-meteo.com/v1/air-quality`
- Registrazioni delle specie: `api.obis.org/v3/checklist` + `api.obis.org/v3/occurrence` (UNESCO OBIS)
- Sfondo mappa: Esri World Dark Gray Base (senza chiave)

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
- **程序化浪声与风声**（Web Audio API），与真实浪高同步。
- **原生 Android 主屏小组件**：三种尺寸（2×1 紧凑、4×1 信息条、4×2 卡片含
  +3…+12 小时预报），Axarquía 风与阿尔沃兰海温；离线显示最近保存值。
- **钓鱼页（Benajarafe – Chilches）**：实时咬钩指数与 48 小时图表及 Solunar
  窗口、10 种目标鱼实时排名与安达卢西亚钓鱼规则。
- **UNESCO OBIS 科学记录**：该区域的物种列表来自开放 OBIS 数据库，保留
  **原始拉丁学名**（斜体、LTR 孤岛），只保留具体物种（*Species* 级，
  不含属与科），附记录数与最近观测日期；24 小时缓存，按记录数排序。
- **单一无伪数据模式**：只用真实 Open-Meteo 数据，绝不用模拟器；徽章与
  遥测检查器明确显示数据流是实时、部分还是失败。
- 界面支持 **9 种语言（ES / EN / DE / DA / FR / IT / 中文 / RU / العربية）**，阿拉伯语为完整
  RTL，canvas、罗盘、图表与数字保持 LTR 孤岛；单位 °C·km/h·hPa ↔ °F·节·mmHg，
  微区 Costa (2 m) / Loma (50 m) / Alto (145 m)，主题 Auto Sky / Dark Glass /
  High-Contrast。

### 运行

在任何现代浏览器中打开 `index.html`——或使用上面的在线演示。
无网络时终端显示红色通知与确切错误文本；没有离线演示模式——数据流始终是真实的。

### 数据源

- 天气：`api.open-meteo.com/v1/forecast`（时区 Europe/Madrid）
- 海洋：`marine-api.open-meteo.com/v1/marine`
- 空气质量：`air-quality-api.open-meteo.com/v1/air-quality`
- 物种记录：`api.obis.org/v3/checklist` + `api.obis.org/v3/occurrence`（UNESCO OBIS）
- 地图底图：Esri World Dark Gray Base（无密钥）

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
- **Звук прибоя и ветра** на Web Audio API, синхронный с реальной высотой волн.
- **Нативные виджеты Android**: три размера (2×1 «Компактный», 4×1 «Полоса»,
  4×2 «Прогноз») с ветром Аксаркии и температурой воды Альборана; оффлайн —
  последние сохранённые значения.
- **Вкладка рыбалки (Бенахарафе – Чилчес)**: живой индекс клёва с 48-часовым
  графиком и Solunar-окнами, рейтинг 10 видов в реальном времени и памятка
  рыболова Андалусии.
- **Научные фиксации UNESCO OBIS**: список видов сектора берётся из открытой базы OBIS
  с **оригинальными латинскими названиями** (курсив, LTR-остров), отфильтрован до
  конкретных видов (ранг *Species*, без родов и семейств), с числом записей и датой
  последней фиксации; кэш 24 ч, сортировка по числу записей.
- **Один честный режим данных**: только реальные Open-Meteo, никакого симулятора —
  бейдж и инспектор телеметрии прямо говорят, живой фид, частичный или ошибка.
- Интерфейс на **9 языках (ES / EN / DE / DA / FR / IT / 中文 / RU / العربية)**, арабский с полным
  RTL и LTR-островами для canvas, компаса, графиков и чисел; единицы °C·км/ч·гПа ↔
  °F·узлы·мм рт. ст., микрозоны Costa (2 м) / Loma (50 м) / Alto (145 м),
  темы Auto Sky / Dark Glass / High-Contrast.

### Запуск

Откройте `index.html` в любом современном браузере — либо используйте живую демо-версию выше.
При отсутствии интернета терминал честно показывает красное уведомление с текстом ошибки;
офлайн-демо-режима нет — данные всегда только реальные.

### Данные

- Погода: `api.open-meteo.com/v1/forecast` (timezone Europe/Madrid)
- Море: `marine-api.open-meteo.com/v1/marine`
- Воздух: `air-quality-api.open-meteo.com/v1/air-quality`
- Фиксации видов: `api.obis.org/v3/checklist` + `api.obis.org/v3/occurrence` (UNESCO OBIS)
- Подложка карты: Esri World Dark Gray Base (без ключа)

---

## AR

**Benajarafe Terminal** هو طرفية أرصاد جوية وبحرية ومناخية مستقلة في ملف واحد
(`index.html`) لقرية **بيناهارافي** (بلدية فيلث-مالاغا، منطقة أكساركية، مقاطعة مالقة،
إسبانيا). بدون أطر عمل ولا أدوات بناء ولا CDN: HTML + CSS + JavaScript خالص
(Canvas 2D، Web Audio API، SVG، Fetch API، LocalStorage).

### المزايا

- **تنبؤ حي من Open-Meteo** (واجهات مفتوحة بدون مفتاح): الأحوال الحالية، 14 يومًا
  بالساعة وباليوم، شروق وغروب الشمس، مؤشر الأشعة فوق البنفسجية مع وقت التعرض
  الآمن لأربعة أنواع بشرة.
- **بحر ألبوراني (Alborán)**: ارتفاع الموج ودوره، الموج الطويل، حرارة سطح البحر،
  التيارات، راية شاطئ آلية (خضراء/صفراء/حمراء) مع توصيات للسباحة وSUP والكياك
  وصيد الشاطئ؛ شارة `AVISO COSTERO: MAREJADA EN ALBORÁN` عندما يتجاوز الموج 1.5 م.
- **كاشف رياح أكساركية محلية**: تيرال (فوهن جاف)، ليفانتي (رطوبة بحرية)،
  بوتيينتي (نسيم محيطي)، نسيم بحري وسكون — مع مؤشر حمل الحريق/الحرارة.
- **خريطة السحب والجبهات**: شبكة 3×3 (9 نقاط) في طلب متعدد النقاط واحد بأربعة
  حقول، تحميل تتابعي بعد الطلبات الرئيسية (تأخير 450 ملّي ثانية)،
  `referrerPolicy: no-referrer`، ذاكرة تخزين محلية 30 دقيقة، واحتياط نقطة واحدة
  عند الحدود؛ خلفية Esri Dark Gray، استيفاء خطي ثنائي لحقل السحب، جسيمات الرياح،
  خط زمني +48 ساعة مع تشغيل، طبقات (كل السحب / المستوى المنخفض / الهطولات)،
  وخط ساحلي متجهي بدون اتصال.
- **مراقبة زراعية وبيئية**: European AQI، PM10/PM2.5، غبار الصحراء (كاليما)،
  حبوب لقاح الزيتون والأعشاب، ET₀ ومؤشر الراحة للمحاصيل شبه الاستوائية
  (أفوكادو، مانجو، زيتون).
- **أرشيف مناخي**: متوسطات 12 شهرًا مع تراكب التنبؤ.
- **صوت أمواج ورياح إجرائي** (Web Audio API) متزامن مع ارتفاع الموج الحقيقي.
- **قطع أندرويد أصلية على الشاشة الرئيسية**: ثلاثة أحجام (2×1 مضغوط، 4×1 شريط
  معلومات، 4×2 بطاقة مع تنبؤ +3…+12 ساعة)، رياح أكساركية وحرارة بحر ألبوراني؛
  بدون اتصال تعرض آخر قيم محفوظة.
- **تبويب الصيد (بيناهارافي – تشيلتشيس)**: مؤشر ضربات حي مع رسم 48 ساعة ونوافذ
  سولار، ترتيب لحظي لـ10 أنواع هدف، وقواعد صياد أندلسي.
- **سجلات علمية UNESCO OBIS**: قائمة أنواع القطاع من قاعدة OBIS المفتوحة بأسمائها
  **اللاتينية العلمية الأصلية** (مائل، جزيرة LTR)، مفلترة إلى الأنواع الملموسة
  (رتبة *Species*، بدون أجناس أو عائلات)، مع عدد السجلات وتاريخ آخر رصد؛ ذاكرة
  24 ساعة، وترتيب حسب عدد السجلات.
- **وضع بيانات واحد صادق**: بيانات Open-Meteo حقيقية فقط، لا محاكاة أبدًا؛ الشارة
  ومفتش القياس عن بُعد يوضحان بوضوح إن كان التدفق حيًا أو جزئيًا أو فاشلًا.
- واجهة بـ**9 لغات (ES / EN / DE / DA / FR / IT / 中文 / RU / العربية)**، والعربية بتخطيط RTL
  كامل مع جزر LTR للوحة الرسم والبوصلة والرسوم والأرقام؛ الوحدات °C·كم/س·هكتوباسكال ↔
  °F·عقد·مم زئبق، المناطق الدقيقة Costa (2 م) / Loma (50 م) / Alto (145 م)،
  السمات Auto Sky / Dark Glass / High-Contrast.

### التشغيل

افتح `index.html` في أي متصفح حديث — أو استخدم العرض الحي أعلاه.
بدون إنترنت تعرض الطرفية إشعارًا أحمر بنص الخطأ بالضبط؛ لا يوجد وضع عرض بدون
اتصال — التدفق دائمًا حقيقي.

### مصادر البيانات

- الطقس: `api.open-meteo.com/v1/forecast` (المنطقة الزمنية Europe/Madrid)
- البحر: `marine-api.open-meteo.com/v1/marine`
- جودة الهواء: `air-quality-api.open-meteo.com/v1/air-quality`
- سجلات الأنواع: `api.obis.org/v3/checklist` + `api.obis.org/v3/occurrence` (UNESCO OBIS)
- خلفية الخريطة: Esri World Dark Gray Base (بدون مفتاح)