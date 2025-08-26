import { ApplicationConfig, importProvidersFrom, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { FormsModule } from '@angular/forms';
import { provideStore } from '@ngrx/store';
import { todoReducer } from './state/todo.reducer';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { provideHttpClient } from '@angular/common/http';
import { provideEffects } from '@ngrx/effects';
import { UsersEffects } from './state/users.effect';
import { userReducer } from './state/users.reducer';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    importProvidersFrom(FormsModule),
    provideHttpClient(),
    provideStore({todo: todoReducer, users: userReducer}),
    provideEffects([UsersEffects]),
    provideStoreDevtools({
      maxAge: 25,
      logOnly: false,
    })
  ]
};
