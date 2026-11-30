import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { appConfig } from './app/app.config';
if ('serviceWorker' in navigator) {
  void navigator.serviceWorker.register('pf-sw.js?v=20261130b', { scope: './' }).then((registration) => {
    void registration.update().catch(() => undefined);
  }).catch(() => undefined);
  let refreshing = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!refreshing) {
      refreshing = true;
      window.location.reload();
    }
  });
}
bootstrapApplication(AppComponent, appConfig).catch(console.error);
