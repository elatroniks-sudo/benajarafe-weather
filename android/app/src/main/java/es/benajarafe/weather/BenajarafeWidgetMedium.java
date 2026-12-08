package es.benajarafe.weather;

import android.content.Context;
import android.widget.RemoteViews;

/**
 * Средний виджет «Информационная полоса (4×1)»: слева Бенахарафе + температура
 * с иконкой; по центру ветер Аксаркии и море Альборана; справа время обновления
 * и кнопка ручного обновления «↻».
 */
public class BenajarafeWidgetMedium extends WeatherWidgetBase {

  @Override
  protected int layoutRes() {
    return R.layout.widget_medium;
  }

  @Override
  protected void render(Context ctx, RemoteViews rv, BenajarafeWeatherStore.Data d) {
    rv.setTextViewText(R.id.widget_title, "Бенахарафе");
    rv.setTextViewText(R.id.widget_temp, d.temp != null ? Math.round(d.temp) + "°" : "—");
    rv.setImageViewResource(R.id.widget_icon, iconFor(d.code));
    String wind = d.windSpeed != null ? d.wind + " " + Math.round(d.windSpeed) + " км/ч" : d.wind;
    rv.setTextViewText(R.id.widget_wind, wind);
    String sea = d.sea != null ? ctx.getString(R.string.widget_sea, String.valueOf(Math.round(d.sea))) : "—";
    if (d.wave != null) sea += " · " + ctx.getString(R.string.widget_wave, String.format(java.util.Locale.ROOT, "%.1f", d.wave));
    rv.setTextViewText(R.id.widget_sea, sea);
    rv.setTextViewText(R.id.widget_updated, d.updated);
  }
}