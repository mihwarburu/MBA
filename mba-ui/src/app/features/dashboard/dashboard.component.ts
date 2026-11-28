import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '../../core/translate.pipe';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, RouterLink, TranslatePipe],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  shortcuts = [
    { label: 'دليل الحسابات',        icon: 'bi-diagram-3',            route: null },
    { label: 'سند تسليم جديد',         icon: 'bi-receipt',              route: '/delivery-notes/new' },
    { label: 'سندات الاستلام',        icon: 'bi-box-seam',             route: '/supplier-receipts' },
    { label: 'قيود اليومية',          icon: 'bi-journal-text',         route: '/journal' },
    { label: 'سندات القبض والصرف',    icon: 'bi-arrow-left-right',     route: '/payment-vouchers' },
    { label: 'حسابات العملاء',        icon: 'bi-people',               route: '/receivables' },
    { label: 'سندات التسليم',          icon: 'bi-truck',                route: '/delivery-notes' },
    { label: 'ميزان المراجعة',        icon: 'bi-layout-three-columns', route: null },
    { label: 'الموردون',              icon: 'bi-shop',                 route: '/vendors' },
    { label: 'العملاء',               icon: 'bi-person-lines-fill',    route: '/customers' },
    { label: 'السيارات',              icon: 'bi-car-front',            route: '/vehicles' },
  ];
}
