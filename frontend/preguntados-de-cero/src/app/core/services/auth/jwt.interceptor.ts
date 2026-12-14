import { HttpErrorResponse, HttpHandlerFn, HttpRequest, HttpStatusCode } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { SessionService } from '../session/session.service';
import { JwtService } from './jwt.service';

export function addJwtTokenInterceptor(
  req: HttpRequest<unknown>,
  next: HttpHandlerFn
) {
  const jwt = inject(JwtService).getToken();
  const session = inject(SessionService);

  const inReq = req.clone({
    headers: req.headers.set('Authorization', `Bearer ${jwt}`)
  })

  return next(inReq).pipe(
    catchError((error: HttpErrorResponse) => {
      if (jwt && error.status === HttpStatusCode.Unauthorized) {
        session.expire();
      }
      return throwError(() => error);
    })
  );
}
