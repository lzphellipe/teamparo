/**
 * Configuração de DESENVOLVIMENTO (substitui environment.ts em `ng serve`).
 *
 * `useMockAuth: true` permite testar o fluxo de login SEM o back-end.
 * Isto é APENAS para desenvolvimento — a credencial abaixo não é segredo
 * e não protege nada. Em produção, quem valida usuário/senha é o Spring Boot.
 */
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api',
  useMockAuth: true,
  // Credencial de DEMONSTRAÇÃO (dev-only). Troque/remova à vontade.
  mockUser: 'admin',
  mockPassword: 'teamparo@2026',
};
