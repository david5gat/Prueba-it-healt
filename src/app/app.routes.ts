import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'User Directory',
    loadComponent: () => import('./features/component/usuario/usuario').then((m) => m.Usuario),
  },
  { path: '**', redirectTo: '' },
];
