// import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
// import { provideRouter } from '@angular/router';
// import { routes } from './app.routes';
// import { provideHttpClient, withInterceptors } from '@angular/common/http';
// import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
// import { providePrimeNG } from 'primeng/config';
// import Aura from '@primeuix/themes/aura';
// import { authInterceptor } from './services/auth-interceptor';

// export const appConfig: ApplicationConfig = {
//   providers: [
//     provideZoneChangeDetection({ eventCoalescing: true }),
//     provideRouter(routes),
//     provideHttpClient(
//       withInterceptors([authInterceptor])
//     ),
//     provideAnimationsAsync(),
//     providePrimeNG({
//       theme: {
//         preset: Aura,
//         options: {
//           prefix: 'p',
//           darkModeSelector: 'system', // מאפשר תמיכה במצב לילה אם תרצי
//           cssLayer: false
//         }
//       }
//     })
//   ]
// };

import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { providePrimeNG } from 'primeng/config'; // הוספת הייבוא הזה
import Aura from '@primeuix/themes/aura';      // הוספת הייבוא הזה
import { authInterceptor } from './services/auth-interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(
      withInterceptors([authInterceptor])
    ),
    provideAnimationsAsync(),
    // הוספת ה-Provider שמגדיר את העיצוב החדש
    providePrimeNG({
        theme: {
            preset: Aura,
            options: {
                darkModeSelector: 'none', // מבטל מצב לילה אוטומטי אם את רוצה רק לבן
                cssLayer: false
            }
        }
    })
  ]
};