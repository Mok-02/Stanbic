import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { tap } from 'rxjs/operators';
import { HttpCacheService } from './http-cache.service';

@Injectable()
export class CachingInterceptor implements HttpInterceptor {
  constructor(private cacheService: HttpCacheService) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // 1. Only intercept if the 'X-Cache' header is present
    if (!req.headers.has('X-Cache')) {
      return next.handle(req);
    }

    // 2. Remove the internal header so the backend server doesn't see it
    const cleanRequest = req.clone({ headers: req.headers.delete('X-Cache') });

    // 3. Check if we already have this request cached
    const cachedResponse = this.cacheService.get(req.urlWithParams);
    if (cachedResponse) {
      return of(cachedResponse); // Cache hit! Return immediately.
    }

    // 4. Cache miss! Fetch from network and save for next time
    return next.handle(cleanRequest).pipe(
      tap(event => {
        if (event instanceof HttpResponse) {
          this.cacheService.put(req.urlWithParams, event);
        }
      })
    );
  }
}