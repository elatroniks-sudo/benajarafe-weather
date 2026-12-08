package es.benajarafe.weather;

import android.content.Context;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.net.HttpURLConnection;
import java.net.URL;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Locale;
import java.util.TimeZone;

/**
 * Единый фоновый загрузчик данных для виджетов Бенахарафе.
 *
 * Лёгкие HTTP GET-запросы через HttpURLConnection (таймаут 6 с) к открытым API
 * Open-Meteo для координат Бенахарафе (36.7156, −4.1858). Разбор — стандартным
 * org.json.JSONObject. Последний успешный ответ сохраняется в SharedPreferences
 * ("BenajarafeWidgetPrefs"), чтобы при отсутствии интернета виджеты показывали
 * последние сохранённые показатели, а не пустые прочерки.
 *
 * Политика безопасности: разрешены только https-адреса Open-Meteo; localhost,
 * петля, приватные и зарезервированные адреса отклоняются до запроса.
 */
public final class BenajarafeWeatherStore {

  /** Broadcast-действие кнопки «↻»: мгновенное обновление всех размещённых виджетов. */
  public static final String ACTION_REFRESH_WIDGET = "es.benajarafe.weather.ACTION_REFRESH_WIDGET";

  private static final String PREFS = "BenajarafeWidgetPrefs";
  private static final String KEY_DATA = "dataJson";
  private static final int TIMEOUT_MS = 6000;

  private static final String URL_WEATHER =
      "https://api.open-meteo.com/v1/forecast?latitude=36.7156&longitude=-4.1858"
          + "&current=temperature_2m,apparent_temperature,weather_code,wind_speed_10m,wind_direction_10m"
          + "&hourly=temperature_2m,weather_code&forecast_days=2&timezone=Europe%2FMadrid";
  private static final String URL_MARINE =
      "https://marine-api.open-meteo.com/v1/marine?latitude=36.7156&longitude=-4.1858"
          + "&current=sea_surface_temperature,wave_height&timezone=Europe%2FMadrid";

  private BenajarafeWeatherStore() {
  }

  /** Снимок значений для отрисовки виджетов. */
  public static final class Data {
    public Double temp, feels, windSpeed, sea, wave;
    public int code;
    public String wind = "—";
    public String updated = "—";
    public final String[] hTime = new String[4];
    public final int[] hCode = new int[4];
    public final Double[] hTemp = new Double[4];
  }

  /** Свежие данные с сервера; при любом сбое — последние сохранённые в SharedPreferences. */
  public static Data load(Context ctx) {
    try {
      JSONObject w = getJson(URL_WEATHER);
      JSONObject m = getJson(URL_MARINE);
      Data d = parse(w, m);
      save(ctx, d);
      return d;
    } catch (Exception e) {
      return loadSaved(ctx);
    }
  }

  /** Только сохранённые значения (офлайн-режим виджетов). */
  public static Data loadSaved(Context ctx) {
    try {
      String raw = ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE).getString(KEY_DATA, null);
      if (raw == null) return new Data();
      return fromJson(new JSONObject(raw));
    } catch (Exception e) {
      return new Data();
    }
  }

  /* ---------- сеть ---------- */

  /** Разрешён только https на хостах Open-Meteo; приватные/loopback-адреса отклоняются. */
  private static boolean allowed(String url) {
    try {
      URL u = new URL(url);
      if (!"https".equalsIgnoreCase(u.getProtocol())) return false;
      String host = u.getHost().toLowerCase(Locale.ROOT);
      if (host.equals("localhost") || host.endsWith(".local") || host.equals("0.0.0.0")
          || host.matches("^127\\..*") || host.matches("^10\\..*") || host.matches("^192\\.168\\..*")
          || host.matches("^169\\.254\\..*") || host.matches("^172\\.(1[6-9]|2\\d|3[01])\\..*")) {
        return false;
      }
      return host.equals("api.open-meteo.com") || host.equals("marine-api.open-meteo.com");
    } catch (Exception e) {
      return false;
    }
  }

  private static JSONObject getJson(String url) throws Exception {
    if (!allowed(url)) throw new Exception("Адрес отклонён политикой безопасности: " + url);
    HttpURLConnection con = (HttpURLConnection) new URL(url).openConnection();
    con.setConnectTimeout(TIMEOUT_MS);
    con.setReadTimeout(TIMEOUT_MS);
    con.setRequestProperty("Accept", "application/json");
    con.connect();
    try {
      int code = con.getResponseCode();
      if (code != 200) throw new Exception("HTTP " + code);
      BufferedReader r = new BufferedReader(new InputStreamReader(con.getInputStream(), "UTF-8"));
      StringBuilder sb = new StringBuilder();
      String line;
      while ((line = r.readLine()) != null) sb.append(line);
      r.close();
      return new JSONObject(sb.toString());
    } finally {
      con.disconnect();
    }
  }

  /* ---------- разбор ---------- */

  private static Double optDouble(JSONObject o, String k) {
    if (!o.has(k) || o.isNull(k)) return null;
    try {
      return o.getDouble(k);
    } catch (Exception e) {
      return null;
    }
  }

  private static Double arrDouble(JSONArray a, int k) {
    if (a == null || k >= a.length() || a.isNull(k)) return null;
    try {
      return a.getDouble(k);
    } catch (Exception e) {
      return null;
    }
  }

  /** Локальный ветер Аксаркии по углу направления. */
  public static String windName(double dir) {
    if (dir >= 290 && dir <= 350) return "Terral";
    if (dir >= 45 && dir <= 115) return "Levante";
    if (dir >= 210 && dir <= 275) return "Poniente";
    return "Brisa";
  }

  private static Data parse(JSONObject w, JSONObject m) throws Exception {
    Data d = new Data();
    JSONObject c = w.getJSONObject("current");
    d.temp = optDouble(c, "temperature_2m");
    d.feels = optDouble(c, "apparent_temperature");
    d.code = c.optInt("weather_code", 0);
    d.windSpeed = optDouble(c, "wind_speed_10m");
    Double dir = optDouble(c, "wind_direction_10m");
    d.wind = dir == null ? "—" : windName(dir);
    JSONObject mc = m.getJSONObject("current");
    d.sea = optDouble(mc, "sea_surface_temperature");
    d.wave = optDouble(mc, "wave_height");
    d.updated = nowHHMM();
    JSONObject h = w.getJSONObject("hourly");
    JSONArray ta = h.getJSONArray("time");
    JSONArray ca = h.getJSONArray("weather_code");
    JSONArray pa = h.getJSONArray("temperature_2m");
    String prefix = nowPrefix();
    int i = 0;
    for (int k = 0; k < ta.length(); k++) {
      String t = ta.getString(k);
      if (t.length() >= 13 && t.substring(0, 13).compareTo(prefix) <= 0) i = k;
    }
    for (int k = 1; k <= 4; k++) {
      int idx = Math.min(i + 3 * k, ta.length() - 1);
      String t = ta.getString(idx);
      d.hTime[k - 1] = "+" + (3 * k) + "ч " + (t.length() >= 16 ? t.substring(11, 16) : "");
      d.hCode[k - 1] = ca.optInt(idx, 0);
      d.hTemp[k - 1] = pa.isNull(idx) ? null : pa.getDouble(idx);
    }
    return d;
  }

  private static String nowHHMM() {
    SimpleDateFormat f = new SimpleDateFormat("HH:mm", Locale.ROOT);
    f.setTimeZone(TimeZone.getTimeZone("Europe/Madrid"));
    return f.format(new Date());
  }

  private static String nowPrefix() {
    SimpleDateFormat f = new SimpleDateFormat("yyyy-MM-dd'T'HH", Locale.ROOT);
    f.setTimeZone(TimeZone.getTimeZone("Europe/Madrid"));
    return f.format(new Date());
  }

  /* ---------- SharedPreferences ---------- */

  private static void save(Context ctx, Data d) {
    try {
      JSONObject o = new JSONObject();
      o.put("temp", d.temp);
      o.put("feels", d.feels);
      o.put("code", d.code);
      o.put("wind", d.wind);
      o.put("windSpeed", d.windSpeed);
      o.put("sea", d.sea);
      o.put("wave", d.wave);
      o.put("updated", d.updated);
      JSONArray ht = new JSONArray();
      for (String s : d.hTime) ht.put(s == null ? "" : s);
      JSONArray hc = new JSONArray();
      for (int v : d.hCode) hc.put(v);
      JSONArray hp = new JSONArray();
      for (Double v : d.hTemp) hp.put(v == null ? JSONObject.NULL : v);
      o.put("hTime", ht);
      o.put("hCode", hc);
      o.put("hTemp", hp);
      ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE)
          .edit().putString(KEY_DATA, o.toString()).apply();
    } catch (Exception e) {
      /* переполнение/ошибка сериализации — не критично */
    }
  }

  private static Data fromJson(JSONObject o) {
    Data d = new Data();
    d.temp = optDouble(o, "temp");
    d.feels = optDouble(o, "feels");
    d.code = o.optInt("code", 0);
    d.wind = o.optString("wind", "—");
    d.windSpeed = optDouble(o, "windSpeed");
    d.sea = optDouble(o, "sea");
    d.wave = optDouble(o, "wave");
    d.updated = o.optString("updated", "—");
    JSONArray ht = o.optJSONArray("hTime");
    JSONArray hc = o.optJSONArray("hCode");
    JSONArray hp = o.optJSONArray("hTemp");
    for (int k = 0; k < 4; k++) {
      d.hTime[k] = ht != null && k < ht.length() ? ht.optString(k, "—") : "—";
      d.hCode[k] = hc != null && k < hc.length() ? hc.optInt(k, 0) : 0;
      d.hTemp[k] = arrDouble(hp, k);
    }
    return d;
  }
}