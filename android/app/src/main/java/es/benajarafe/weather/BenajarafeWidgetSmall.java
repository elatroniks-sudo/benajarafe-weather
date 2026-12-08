package es.benajarafe.weather;

import android.content.Context;
import android.widget.RemoteViews;

/**
 * Малый виджет «Компактный (2×1)»: подпись Бенахарафе, иконка погоды,
 * крупная текущая температура и «Ощущ. NN°».
 */
public class BenajarafeWidgetSmall extends WeatherWidgetBase {

  @Override
  protected int layoutRes() {
    return R.layout.widget_small;
  }

  @Override
  protected void render(Context ctx, RemoteViews rv, BenajarafeWeatherStore.Data d) {
    rv.setTextViewText(R.id.widget_title, "Бенахарафе");
    rv.setTextViewText(R.id.widget_temp, d.temp != null ? Math.round(d.temp) + "°" : "—");
    rv.setTextViewText(R.id.widget_feels, d.feels != null ? ctx.getString(R.string.widget_feels, String.valueOf(Math.round(d.feels))) : "");
    rv.setImageViewResource(R.id.widget_icon, iconFor(d.code));
  }
}