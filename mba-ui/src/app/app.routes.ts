import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/dashboard/dashboard.component')
      .then(m => m.DashboardComponent)
  },
  {
    path: 'accounts-hub',
    loadComponent: () => import('./features/accounts-hub/accounts-hub.component')
      .then(m => m.AccountsHubComponent)
  },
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
  },
  {
    path: 'sales',
    loadComponent: () => import('./features/sales/sales-hub.component')
      .then(m => m.SalesHubComponent)
  },
  {
    path: 'purchases',
    loadComponent: () => import('./features/purchases/purchases-hub.component')
      .then(m => m.PurchasesHubComponent)
  },
  {
    path: 'payables',
    loadComponent: () => import('./features/payables/payables.component')
      .then(m => m.PayablesComponent)
  },
  {
    path: 'receivables',
    loadComponent: () => import('./features/receivables/receivables.component')
      .then(m => m.ReceivablesComponent)
  },
  {
    path: 'payment-vouchers',
    loadComponent: () => import('./features/payment-vouchers/payment-vouchers.component')
      .then(m => m.PaymentVouchersComponent)
  },
  {
    path: 'payment-vouchers/new',
    loadComponent: () => import('./features/payment-vouchers/payment-voucher-form.component')
      .then(m => m.PaymentVoucherFormComponent)
  },
  {
    path: 'supplier-receipts',
    loadComponent: () => import('./features/supplier-receipts/supplier-receipts.component')
      .then(m => m.SupplierReceiptsComponent)
  },
  {
    path: 'delivery-notes',
    loadComponent: () => import('./features/delivery-notes/delivery-notes.component')
      .then(m => m.DeliveryNotesComponent)
  },
  {
    path: 'delivery-notes/new',
    loadComponent: () => import('./features/delivery-notes/delivery-note-form.component')
      .then(m => m.DeliveryNoteFormComponent)
  },
  { path: 'vendors',     loadComponent: () => import('./features/vendors/vendors.component').then(m => m.VendorsComponent) },
  { path: 'vendors/new', loadComponent: () => import('./features/vendors/vendor-form.component').then(m => m.VendorFormComponent) },
  { path: 'customers',     loadComponent: () => import('./features/customers/customers.component').then(m => m.CustomersComponent) },
  { path: 'customers/new', loadComponent: () => import('./features/customers/customer-form.component').then(m => m.CustomerFormComponent) },
  { path: 'carriers',     loadComponent: () => import('./features/carriers/carriers.component').then(m => m.CarriersComponent) },
  { path: 'carriers/new', loadComponent: () => import('./features/carriers/carrier-form.component').then(m => m.CarrierFormComponent) },
  { path: 'vehicles',     loadComponent: () => import('./features/vehicles/vehicles.component').then(m => m.VehiclesComponent) },
  { path: 'vehicles/new', loadComponent: () => import('./features/vehicles/vehicle-form.component').then(m => m.VehicleFormComponent) }
];
