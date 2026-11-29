import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, delay, map, of, tap, throwError } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AuthUser, LoginResponse } from './auth.models';

/**
 * Autenticação do admin.
 *
 * ⚠️ IMPORTANTE (fronteira cliente/servidor):
 * Este serviço NÃO é a segurança do admin — ele só conduz o fluxo na UI.
 * Quem valida usuário/senha, emite o token e autoriza cada requisição é o
 * back-end (Spring Boot + Spring Security). Veja SECURITY.md.
 *
 * Armazenamento do token: sessionStorage (limpo ao fechar a aba, não
 * compartilhado entre abas). É um meio-termo pragmático; o padrão mais
 * seguro é o back-end entregar um cookie httpOnly + Secure + SameSite,
 * e então o front nem toca no token (basta `withCredentials`). Ver SECURITY.md.
 */
const TOKEN_KEY = 'tp.admin.token';
const USER_KEY = 'tp.admin.user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);

  private readonly _user = signal<AuthUser | null>(this.readUser());
  private _token: string | null = sessionStorage.getItem(TOKEN_KEY);

  readonly user = this._user.asReadonly();
  readonly isAuthenticated = computed(() => this._user() !== null);

  get token(): string | null {
    return this._token;
  }

  login(username: string, password: string): Observable<AuthUser> {
    if (environment.useMockAuth) {
      return this.mockLogin(username, password);
    }
    // PRODUÇÃO: o back-end valida e responde com o token + dados do usuário.
    return this.http
      .post<LoginResponse>(`${environment.apiUrl}/auth/login`, { username, password })
      .pipe(
        tap((res) => this.persist(res.token, res.user)),
        map((res) => res.user),
      );
  }

  logout(): void {
    // Em produção, avise o back-end para invalidar o token/sessão (best effort).
    if (!environment.useMockAuth && this._token) {
      this.http.post(`${environment.apiUrl}/auth/logout`, {}).subscribe({ error: () => {} });
    }
    this.clear();
  }

  // --- interno ---

  private mockLogin(username: string, password: string): Observable<AuthUser> {
    const ok = username === environment.mockUser && password === environment.mockPassword;
    if (!ok) {
      return throwError(() => ({ status: 401, message: 'Usuário ou senha inválidos.' })).pipe(delay(500));
    }
    const user: AuthUser = { username, roles: ['ADMIN'] };
    return of(user).pipe(
      delay(500),
      tap(() => this.persist('mock-token.dev-only', user)),
    );
  }

  private persist(token: string, user: AuthUser): void {
    this._token = token;
    sessionStorage.setItem(TOKEN_KEY, token);
    sessionStorage.setItem(USER_KEY, JSON.stringify(user));
    this._user.set(user);
  }

  private clear(): void {
    this._token = null;
    sessionStorage.removeItem(TOKEN_KEY);
    sessionStorage.removeItem(USER_KEY);
    this._user.set(null);
  }

  private readUser(): AuthUser | null {
    const raw = sessionStorage.getItem(USER_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as AuthUser;
    } catch {
      return null;
    }
  }
}
