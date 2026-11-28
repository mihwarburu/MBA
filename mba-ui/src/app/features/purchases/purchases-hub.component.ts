import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-purchases-hub',
  imports: [CommonModule, RouterLink],
  templateUrl: './purchases-hub.component.html',
  styleUrl: './purchases-hub.component.scss'
})
export class PurchasesHubComponent {
  columns: { title: string; items: { label: string; route?: string }[] }[] = [
    {
      title: 'المشتريات',
      items: [
        { label: 'طلب مواد' },
        { label: 'طلب الشراء' },
        { label: 'فواتير المشتريات' },
        { label: 'طلب عرض أسعار' },
        { label: 'تسعيرة المورد' },
      ]
    },
    {
      title: 'الأصناف والأسعار',
      items: [
        { label: 'صنف' },
        { label: 'سعر الصنف' },
        { label: 'قائمة الأسعار' },
        { label: 'حزمة المنتجات' },
        { label: 'مجموعة الصنف' },
        { label: 'الخطة الترويجية' },
        { label: 'قاعدة التسعير' },
      ]
    },
    {
      title: 'المورد',
      items: [
        { label: 'الموردون',    route: '/vendors' },
        { label: 'مورد جديد',  route: '/vendors/new' },
        { label: 'مجموعة المورد' },
        { label: 'اتصال' },
        { label: 'عنوان المنشأة' },
      ]
    },
    {
      title: 'النقل',
      items: [
        { label: 'الناقلون',  route: '/carriers' },
        { label: 'المركبات',  route: '/vehicles' },
      ]
    },
    {
      title: 'التقارير الرئيسية',
      items: [
        { label: 'تحليل المشتريات' },
        { label: 'تحليل أوامر الشراء' },
        { label: 'تحليل المبيعات حسب المورد' },
        { label: 'تحليل طلبات الشراء' },
        { label: 'المقتفي المشتريات' },
      ]
    }
  ];
}
