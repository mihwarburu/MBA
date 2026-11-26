import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'journal', pathMatch: 'full' },
  {
    path: 'accounts',
    loadComponent: () => import('./features/chart-of-accounts/chart-of-accounts.component')
      .then(m => m.ChartOfAccountsComponent)
  },
  {
    path: 'journal',
    loadComponent: () => import('./features/journal/journal-list.component')
      .then(m => m.JournalListComponent)
  },
  {
    path: 'journal/new',
    loadComponent: () => import('./features/journal/journal-form.component')
      .then(m => m.JournalFormComponent)
  },
  {
    path: 'trial-balance',
    loadComponent: () => import('./features/trial-balance/trial-balance.component')
      .then(m => m.TrialBalanceComponent)
  }
];
