import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpErrorResponse
} from '@angular/common/http';
import { environment } from 'src/environments/environment.development';

import { Injectable } from '@angular/core';

import { Router } from '@angular/router';
import { AuthStorageService } from './auth-storage.service';

import {
  Observable,
  throwError
} from 'rxjs';

import { catchError } from 'rxjs/operators';

@Injectable()

export class AuthInterceptor
implements HttpInterceptor {

  constructor(
    private router: Router,
    private authStorage: AuthStorageService
  ) {}

  intercept(
    request: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    const authorizationHeader = this.authStorage.getAuthorizationHeader();
    let modifiedRequest = request;

    const headers: Record<string, string> = {};

    if (environment.apiKeyHeader && environment.apiKeyValue) {
      headers[environment.apiKeyHeader] = environment.apiKeyValue;
    }

    if (authorizationHeader && !request.url.includes('/auth/signin') && !request.url.includes('/auth/generateOtp') && !request.url.includes('/auth/verifyOtp')) {
      headers['Authorization'] = authorizationHeader;
    }

    if (Object.keys(headers).length > 0) {
      modifiedRequest = request.clone({ setHeaders: headers });
    }

    return next.handle(modifiedRequest).pipe(
      catchError((error: HttpErrorResponse) => {
        if (error.status === 401) {
          this.authStorage.clearAuth();
          // Do not force the app back to login on every 401.
          // Let the component handle the error and show feedback.
        }

        return throwError(() => error);
      })
    );
  }
}