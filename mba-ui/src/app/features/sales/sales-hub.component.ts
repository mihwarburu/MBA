import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '../../core/translate.pipe';

@Component({
  selector: 'app-sales-hub',
  imports: [CommonModule, RouterLink, TranslatePipe],
  templateUrl: './sales-hub.component.html',
  styleUrl: './sales-hub.component.scss'
})
export class SalesHubComponent {
  columns: { title: string; items: { label: string; route?: string }[] }[] = [
    {
      title: 'المبيعات',
      items: [
        { label: 'العملاء',       route: '/customers' },
        { label: 'عميل جديد',    route: '/customers/new' },
        { label: 'عرض أسعار' },
        { label: 'امر البيع' },
        { label: 'فاتورة مبيعات' },
        { label: 'شريك المبيعات' },
        { label: 'مندوب المبيعات' },
      ]
    },
    {
      title: 'نقاط البيع',
      items: [
        { label: 'بروفيل نقاط البيع' },
        { label: 'إعدادات نقاط البيع' },
        { label: 'دخول فتح نقاط البيع' },
        { label: 'دخول إغلاق نقاط البيع' },
        { label: 'حركة نقاط العميل الدائم' },
      ]
    },
    {
      title: 'الأصناف و التسعير',
      items: [
        { label: 'صنف' },
        { label: 'سعر الصنف' },
        { label: 'قائمة الأسعار' },
        { label: 'مجموعة الصنف' },
        { label: 'حزمة المنتجات' },
        { label: 'الخطة الترويجية' },
        { label: 'قاعدة التسعير' },
        { label: 'قواعد الشحن' },
        { label: 'كود الكوبون' },
      ]
    }
  ];
}
