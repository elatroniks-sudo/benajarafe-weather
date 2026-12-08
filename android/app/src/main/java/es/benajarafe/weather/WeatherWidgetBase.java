package es.benajarafe.weather;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.widget.RemoteViews;

import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

/**
 * Общая база трёх виджетов Бенахарафе: асинхронная загрузка (goAsync +
 * однопоточный ExecutorService), отрисовка всех экземпляров и PendingIntent-ы
 * (тап по области → MainActivity; кнопка «↻» → broadcast ACTION_REFRESH_WIDGET
 * на все размещённые виджеты).
 */
public abstract class WeatherWidgetBase extends AppWidgetProvider {

  private static final ExecutorService EXECUTOR = Executors.newSingleThreadExecutor();

  /** layoutRes() виджета (используется и для previewLayout через XML). */
  protected abstract int layoutRes();

  /** Заполнение RemoteViews значениями Data. */
  protected abstract void render(Context ctx, RemoteViews rv, BenajarafeWeatherStore.Data d);

  @Override
  public void onUpdate(Context context, AppWidgetManager mgr, int[] appWidgetIds) {
    refresh(context, appWidgetIds);
  }

  @Override
  public void onReceive(Context context, Intent intent) {
    if (BenajarafeWeatherStore.ACTION_REFRESH_WIDGET.equals(intent.getAction())) {
      AppWidgetManager mgr = AppWidgetManager.getInstance(context);
      refresh(context, mgr.getAppWidgetIds(new ComponentName(context, getClass())));
      return;
    }
    super.onReceive(context, intent);
  }

  /** Загрузка в фоне + перерисовка всех экземпляров; главный поток не блокируется. */
  protected void refresh(final Context context, final int[] ids) {
    if (ids == null || ids.length == 0) return;
    final PendingResult pendingResult = goAsync();
    EXECUTOR.execute(new Runnable() {
      @Override
      public void run() {
        try {
          BenajarafeWeatherStore.Data d = BenajarafeWeatherStore.load(context.getApplicationContext());
          AppWidgetManager mgr = AppWidgetManager.getInstance(context);
          for (int id : ids) {
            RemoteViews rv = new RemoteViews(context.getPackageName(), layoutRes());
            render(context, rv, d);
            rv.setOnClickPendingIntent(R.id.widget_root, mainIntent(context));
            rv.setOnClickPendingIntent(R.id.widget_refresh, refreshIntent(context));
            mgr.updateAppWidget(id, rv);
          }
        } catch (Throwable t) {
          /* виджет остаётся на последних данных — без падения receiver */
        } finally {
          pendingResult.finish();
        }
      }
    });
  }

  /** Тап по основной области → наше приложение. */
  protected static PendingIntent mainIntent(Context c) {
    Intent i = new Intent(c, MainActivity.class);
    i.setAction(Intent.ACTION_MAIN);
    i.addCategory(Intent.CATEGORY_LAUNCHER);
    return PendingIntent.getActivity(c, 100, i,
        PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
  }

  /** Кнопка «↻» → broadcast на все receivers с этим действием. */
  protected static PendingIntent refreshIntent(Context c) {
    Intent i = new Intent(BenajarafeWeatherStore.ACTION_REFRESH_WIDGET);
    i.setPackage(c.getPackageName());
    return PendingIntent.getBroadcast(c, 101, i,
        PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
  }

  /** weather_code → иконка-Drawable. */
  protected static int iconFor(int code) {
    if (code == 0) return R.drawable.ic_w_sun;
    if (code <= 3) return R.drawable.ic_w_cloud;
    if (code == 45 || code == 48) return R.drawable.ic_w_fog;
    if ((code >= 51 && code <= 67) || (code >= 80 && code <= 86)) return R.drawable.ic_w_rain;
    if (code >= 71 && code <= 77) return R.drawable.ic_w_snow;
    if (code >= 95) return R.drawable.ic_w_storm;
    return R.drawable.ic_w_cloud;
  }
}