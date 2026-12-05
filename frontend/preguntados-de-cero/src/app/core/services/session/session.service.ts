import { inject, Injectable } from '@angular/core';
import { JwtService } from '@/app/core/services/auth/jwt.service';
import { NavegateService } from '@/app/core/services/navegate/navegate.services';
import { UserService } from '@/app/shared/services/user.service';

@Injectable({
  providedIn: 'root'
})
export class SessionService {
  private jwtService = inject(JwtService);
  private userService = inject(UserService);
  private navegateService = inject(NavegateService);

  /** Cierre voluntario: limpia la sesion y vuelve a la home. */
  logout() {
    this.clear();
    this.navegateService.goHome();
  }

  /** La sesion dejo de ser valida (ej. token vencido): limpia y pide iniciar sesion de nuevo. */
  expire() {
    this.clear();
    this.navegateService.goLogin();
  }

  private clear() {
    this.jwtService.removeToken();
    this.userService.clear();
  }
}
