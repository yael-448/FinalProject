import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './services/auth-interceptor'; // ודאי שיצרת את הקובץ הזה

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    // כאן הוספנו את הרישום של האינטרספטור
    provideHttpClient(
      withInterceptors([authInterceptor])
    ),
  ]
};