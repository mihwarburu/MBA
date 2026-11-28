import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-accounts-hub',
  imports: [CommonModule, RouterLink],
  templateUrl: './accounts-hub.component.html',
  styleUrl: './accounts-hub.component.scss'
})
export class AccountsHubComponent {
  columns: { title: string; items: { label: string; route?: string }[] }[] = [
    {
      title: 'الموردون',
      items: [
        { label: 'الموردون',       route: '/vendors' },
        { label: 'مورد جديد',     route: '/vendors/new' },
        { label: 'حسابات الموردين', route: '/payables' },
      ]
    },
    {
      title: 'العملاء',
      items: [
        { label: 'العملاء',        route: '/customers' },
        { label: 'عميل جديد',     route: '/customers/new' },
        { label: 'حسابات العملاء', route: '/receivables' },
      ]
    },
    {
      title: 'النقل والمركبات',
      items: [
        { label: 'الناقلون',   route: '/carriers' },
        { label: 'المركبات',   route: '/vehicles' },
      ]
    },
    {
      title: 'الحسابات والتقارير',
      items: [
        { label: 'شجرة الحسابات',         route: '/accounts' },
        { label: 'قيود اليومية',           route: '/journal' },
        { label: 'ميزان المراجعة',         route: '/trial-balance' },
        { label: 'سندات القبض والصرف',     route: '/payment-vouchers' },
      ]
    }
  ];
}
