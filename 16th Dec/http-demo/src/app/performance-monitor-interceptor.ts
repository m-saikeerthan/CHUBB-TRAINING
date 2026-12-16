import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { tap } from 'rxjs';

export const performanceMonitorInterceptor: HttpInterceptorFn = (req, next) => {
  const startTime = Date.now();

  return next(req).pipe(
    tap((event) => {
      if (event instanceof HttpResponse) {
        const endTime = Date.now();
        const duration = endTime - startTime;
        const path = new URL(req.url, window.location.origin).pathname;

        console.log(`${req.method} ${path} completed in ${duration} ms`);
      }
    })
  );
};