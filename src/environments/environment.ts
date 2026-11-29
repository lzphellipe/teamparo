/**
 * Configuração de PRODUÇÃO.
 *
 * Em produção a autenticação é SEMPRE feita pelo back-end (Spring Boot).
 * `useMockAuth` fica desligado — nenhuma credencial vive no front-end.
 */
export const environment = {
  production: true,
  /** Base da API. Mesma origem (atrás de proxy/reverse proxy) evita CORS e permite cookies httpOnly. */
  apiUrl: '/api',
  /** NUNCA true em produção. */
  useMockAuth: false,
  /** Credenciais de demonstração — ignoradas quando useMockAuth=false. */
  mockUser: '',
  mockPassword: '',
};
