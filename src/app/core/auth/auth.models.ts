/** Modelos de autenticação do admin. */

export interface LoginRequest {
  username: string;
  password: string;
}

export interface AuthUser {
  username: string;
  roles: string[];
}

/** Resposta esperada do endpoint POST {apiUrl}/auth/login do back-end. */
export interface LoginResponse {
  token: string;
  user: AuthUser;
}
