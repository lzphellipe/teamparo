import { inject } from '@angular/core';
import { HttpInterceptorFn } from '@angular/common/http';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AuthService } from './auth.service';

/**
 * - Anexa o token Bearer apenas em chamadas para a própria API.
 * - Em 401/403, encerra a sessão local e manda para o login.
 *
 * Se o back-end usar cookie httpOnly (recomendado), troque o setHeaders por
 * `withCredentials: true` e deixe o navegador enviar o cookie sozinho.
 */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  const paraApi = req.url.startsWith(environment.apiUrl);
  const reqAutenticada =
    paraApi && auth.token
      ? req.clone({ setHeaders: { Authorization: `Bearer ${auth.token}` } })
      : req;

  return next(reqAutenticada).pipe(
    catchError((err) => {
      if (paraApi && (err?.status === 401 || err?.status === 403)) {
        auth.logout();
        router.navigate(['/acesso']);
      }
      return throwError(() => err);
    }),
  );
};
