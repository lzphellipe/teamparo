import { inject } from '@angular/core';
import { CanActivateFn, CanMatchFn, Router } from '@angular/router';
import { AuthService } from './auth.service';

/**
 * Oculta a rota /admin para quem não está autenticado: como `canMatch`,
 * um visitante anônimo que acessar /admin NÃO casa a rota e é levado à home
 * — a área administrativa simplesmente "não existe" para ele.
 *
 * ⚠️ Isto é ocultação/UX, não autorização. A proteção real é no back-end:
 * cada endpoint /api/** exige token válido e papel ADMIN (Spring Security).
 */
export const adminMatchGuard: CanMatchFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  return auth.isAuthenticated() ? true : router.createUrlTree(['/']);
};

/** Protege navegações internas dentro do /admin (sessão expirou → login). */
export const adminActivateGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  return auth.isAuthenticated() ? true : router.createUrlTree(['/acesso']);
};
