import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { reqInterceptorInterceptor } from 'core/interceptor/req-interceptor-interceptor';
import { resInterceptorInterceptor } from 'core/interceptor/res-interceptor-interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(withInterceptors([reqInterceptorInterceptor, resInterceptorInterceptor])),
  ]
};
