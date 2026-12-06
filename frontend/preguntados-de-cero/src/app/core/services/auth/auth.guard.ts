import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { LOGIN_URL } from '@/app/shared/routes/routes';
import { JwtService } from './jwt.service';

/** Permite el acceso solo con un token vigente; si no, redirige al login. */
export const authGuard: CanActivateFn = () => {
  const isAuthenticated = !!inject(JwtService).isAuthenticate();

  return isAuthenticated || inject(Router).createUrlTree([LOGIN_URL]);
};
