import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'exam', pathMatch: 'full' },
  {
    path: 'exam',
    loadChildren: () =>
      import('./features/exam/exam.routes').then((m) => m.examRoutes),
  },
];
