package es.benajarafe.weather;

import android.content.Context;
import android.widget.RemoteViews;

/**
 * Большой виджет «Карточка с прогнозом (4×2)»: сверху Бенахарафе · Costa,
 * температура, ощущаемая температура, локальный ветер, вода и волна Альборана,
 * кнопка «↻»; снизу горизонтальный ряд из 4 колонок почасового прогноза
 * (+3/+6/+9/+12 ч: время, иконка, температура).
 */
public class BenajarafeWidgetLarge extends WeatherWidgetBase {

  @Override
  protected int layoutRes() {
    return R.layout.widget_large;
  }

  @Override
  protected void render(Context ctx, RemoteViews rv, BenajarafeWeatherStore.Data d) {
    rv.setTextViewText(R.id.widget_title, "Бенахарафе · Costa");
    rv.setTextViewText(R.id.widget_temp, d.temp != null ? Math.round(d.temp) + "°" : "—");
    rv.setTextViewText(R.id.widget_feels, d.feels != null ? ctx.getString(R.string.widget_feels, String.valueOf(Math.round(d.feels))) : "");
    String wind = d.windSpeed != null ? d.wind + " " + Math.round(d.windSpeed) + " км/ч" : d.wind;
    rv.setTextViewText(R.id.widget_wind, wind);
    String sea = d.sea != null ? ctx.getString(R.string.widget_sea, String.valueOf(Math.round(d.sea))) : "—";
    if (d.wave != null) sea += " · " + ctx.getString(R.string.widget_wave, String.format(java.util.Locale.ROOT, "%.1f", d.wave));
    rv.setTextViewText(R.id.widget_sea, sea);
    rv.setTextViewText(R.id.widget_updated, d.updated);
    rv.setImageViewResource(R.id.widget_icon, iconFor(d.code));
    int[] icons = { R.id.widget_h0icon, R.id.widget_h1icon, R.id.widget_h2icon, R.id.widget_h3icon };
    int[] labels = { R.id.widget_h0label, R.id.widget_h1label, R.id.widget_h2label, R.id.widget_h3label };
    int[] temps = { R.id.widget_h0temp, R.id.widget_h1temp, R.id.widget_h2temp, R.id.widget_h3temp };
    for (int k = 0; k < 4; k++) {
      rv.setTextViewText(labels[k], d.hTime[k] != null ? d.hTime[k] : "—");
      rv.setTextViewText(temps[k], d.hTemp[k] != null ? Math.round(d.hTemp[k]) + "°" : "—");
      rv.setImageViewResource(icons[k], iconFor(d.hCode[k]));
    }
  }
}