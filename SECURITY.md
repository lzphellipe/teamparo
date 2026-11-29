# Segurança — TEAMPARO

Este documento descreve o modelo de segurança do site e, principalmente, **o que
precisa existir no back-end** para que a área administrativa seja de fato segura.

## Princípio: o front-end não é a fronteira de segurança

O site é um SPA Angular que roda no navegador. Tudo o que vai para o cliente
(JS, rotas, "guards") é visível e pode ser burlado. Portanto:

- Guard de rota, login na tela e "esconder a rota /admin" são **experiência do
  usuário e defesa em profundidade** — não autorização.
- **A autorização real é no back-end**: cada endpoint `/api/**` precisa exigir um
  token/sessão válido e o papel adequado, de forma independente do front.

Se o back-end estiver correto, mesmo quem burlar o front não acessa nenhum dado.

## O que já está implementado no front-end (este repositório)

- **Login do admin** (`/acesso`) com usuário e senha, via `AuthService`.
- **Rota /admin oculta**: `canMatch` leva o visitante anônimo para a home (a área
  "não existe" para quem não está logado); `canActivateChild` protege a navegação
  interna. Nenhum link público aponta para o admin.
- **Interceptor HTTP**: anexa `Authorization: Bearer <token>` só nas chamadas à API
  e, em `401/403`, encerra a sessão e redireciona para o login.
- **Lazy loading**: o código do admin fica em chunks separados, fora do bundle inicial.
- **Content Security Policy** e `Referrer-Policy` no `index.html`; demais cabeçalhos
  de segurança em `/security/` (precisam ser HTTP headers).
- **XSS**: o Angular escapa interpolações por padrão; o projeto não usa `innerHTML`
  nem `bypassSecurityTrust*`.
- **Sem segredos no front**: nenhuma credencial real é embarcada. A credencial de
  `environment.development.ts` é apenas para o modo mock de desenvolvimento.

### Armazenamento do token

Hoje o token fica em `sessionStorage` (limpo ao fechar a aba). É um meio-termo.
**Recomendado em produção:** o back-end entrega a sessão em **cookie `HttpOnly` +
`Secure` + `SameSite=Strict`**; assim o JS nunca toca no token (imune a roubo por
XSS). Nesse modelo, troque o `setHeaders` do interceptor por `withCredentials: true`.

## O que o back-end (Spring Boot) precisa fazer — checklist (OWASP)

- [ ] **Autenticação** com Spring Security; senhas com **BCrypt/Argon2** (nunca em texto puro).
- [ ] **Autorização por papel** em cada endpoint (`ADMIN`) — não confie no front.
- [ ] **Sessão**: JWT curto + refresh, ou cookie de sessão `HttpOnly/Secure/SameSite`.
- [ ] **CSRF**: proteção habilitada quando usar cookies (token CSRF).
- [ ] **Throttling de login + bloqueio** após N tentativas (anti brute-force).
- [ ] **Rate limiting** geral da API.
- [ ] **CORS** restrito à origem do site.
- [ ] **Validação de entrada** no servidor (Bean Validation) e **saída** codificada.
- [ ] **SQL Injection**: usar JPA/consultas parametrizadas (nunca concatenar SQL).
- [ ] **HTTPS obrigatório** + **HSTS**; cabeçalhos de segurança no edge (ver `/security/`).
- [ ] **Mensagens de erro genéricas** no login (não revelar se o usuário existe).
- [ ] **Logs e auditoria** de acessos administrativos (sem dados sensíveis em claro).
- [ ] **LGPD**: dados do cadastro de famílias tratados com base legal, mínimos e protegidos.
- [ ] **Dependências**: `npm audit` no front e verificação de CVEs no back (OWASP Dependency-Check).
- [ ] **Segredos** fora do código (variáveis de ambiente / cofre).

## Ligando o front ao back-end

1. Em `src/environments/environment.ts`, aponte `apiUrl` para a API e mantenha
   `useMockAuth: false`.
2. Implemente no Spring Boot: `POST /api/auth/login` → `{ token, user }` e
   `POST /api/auth/logout`.
3. Troque os serviços mock (`AdminDataService`, `CadastroService`) por chamadas
   `HttpClient` aos endpoints reais.

## Como reportar uma vulnerabilidade

Envie um e-mail para **seguranca@teamparo.org.br** (ajustar) com a descrição e os
passos para reproduzir. Não abra issue pública para falhas de segurança.
