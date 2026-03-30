import { ApplicationConfig, importProvidersFrom, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { authreqInterceptor } from '../interceptor/authreq-interceptor';
import { authTokenInterceptor } from '../interceptor/auth-token-interceptor';

//for menu th en
import { provideTranslateService } from '@ngx-translate/core';
import { provideTranslateHttpLoader } from '@ngx-translate/http-loader';
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(
      withInterceptors([authreqInterceptor, authTokenInterceptor])),
    provideTranslateService({
      loader: provideTranslateHttpLoader({ prefix: "/i18n/" }),
      fallbackLang: 'en',
      lang: 'th'
    })


  ]
};
