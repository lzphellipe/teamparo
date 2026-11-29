import { Routes } from '@angular/router';
import { adminActivateGuard, adminMatchGuard } from './core/auth/auth.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/site/site-layout/site-layout.component').then((m) => m.SiteLayoutComponent),
    children: [
      {
        path: '',
        loadComponent: () => import('./features/site/home/home.component').then((m) => m.HomeComponent),
        title: 'TEAMPARO — Inclusão e amparo à neurodiversidade',
      },
      {
        path: 'transparencia',
        loadComponent: () => import('./features/site/transparencia/transparencia.component').then((m) => m.TransparenciaComponent),
        title: 'Transparência — TEAMPARO',
      },
      {
        path: 'cadastro-familia',
        loadComponent: () => import('./features/site/cadastro-familia/cadastro-familia.component').then((m) => m.CadastroFamiliaComponent),
        title: 'Cadastro de famílias atípicas — TEAMPARO',
      },
    ],
  },

  // Login da área restrita (rota não divulgada no site).
  {
    path: 'acesso',
    loadComponent: () => import('./features/admin/login/login.component').then((m) => m.LoginComponent),
    title: 'Acesso restrito — TEAMPARO',
  },

  {
    // Área administrativa — OCULTA: canMatch manda o anônimo para a home,
    // como se a rota não existisse. (A autorização real é no back-end.)
    path: 'admin',
    canMatch: [adminMatchGuard],
    canActivateChild: [adminActivateGuard],
    loadComponent: () =>
      import('./features/admin/admin-layout/admin-layout.component').then((m) => m.AdminLayoutComponent),
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadComponent: () => import('./features/admin/pages/dashboard/dashboard.component').then((m) => m.DashboardComponent),
        title: 'Painel — TEAMPARO',
      },
      {
        path: 'eventos',
        loadComponent: () => import('./features/admin/pages/eventos/eventos.component').then((m) => m.EventosComponent),
        title: 'Eventos — TEAMPARO',
      },
      {
        path: 'doacoes',
        loadComponent: () => import('./features/admin/pages/doacoes/doacoes.component').then((m) => m.DoacoesComponent),
        title: 'Doações — TEAMPARO',
      },
      {
        path: 'voluntarios',
        loadComponent: () => import('./features/admin/pages/voluntarios/voluntarios.component').then((m) => m.VoluntariosComponent),
        title: 'Voluntários — TEAMPARO',
      },
    ],
  },

  { path: '**', redirectTo: '' },
];
