import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '../../core/translate.pipe';

@Component({
  selector: 'app-payables',
  imports: [CommonModule, RouterLink, TranslatePipe],
  templateUrl: './payables.component.html',
  styleUrl: './payables.component.scss'
})
export class PayablesComponent {
  shortcuts = [
    { label: 'فاتورة مشتريات',       route: null },
    { label: 'قيد دفع',              route: '/payment-vouchers' },
    { label: 'قيد يومية',            route: '/journal' },
    { label: 'حسابات الموردين',      route: null },
  ];

  cards = [
    {
      title: 'الفوترة',
      items: ['فاتورة مشتريات', 'المورد']
    },
    {
      title: 'المدفوعات',
      items: ['قيد دفع', 'قيد يومية', 'مطابقة المدفوعات']
    },
    {
      title: 'التقارير',
      items: ['حسابات الموردين', 'ملخص حسابات الموردين', 'سجل المشتريات', 'سجل المشتريات حسب الصنف', 'تحليل أوامر الشراء', 'البنود المستلمة للفوترة', 'ملخص دفتر المورد']
    }
  ];
}
