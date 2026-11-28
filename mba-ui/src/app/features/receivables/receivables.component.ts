import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslatePipe } from '../../core/translate.pipe';

@Component({
  selector: 'app-receivables',
  imports: [CommonModule, TranslatePipe],
  templateUrl: './receivables.component.html',
  styleUrl: './receivables.component.scss'
})
export class ReceivablesComponent {
  shortcuts = [
    { label: 'فاتورة مبيعات' },
    { label: 'فاتورة نقطة البيع' },
    { label: 'قيد دفع' },
    { label: 'قيد يومية' },
    { label: 'حسابات العملاء' },
    { label: 'مركز التكلفة' },
  ];

  cards = [
    {
      title: 'الفوترة',
      items: ['فاتورة مبيعات', 'العميل']
    },
    {
      title: 'المدفوعات',
      items: ['قيد دفع', 'طلب دفع', 'مطابقة المدفوعات', 'حساب بوابة الدفع']
    },
    {
      title: 'التحصيل',
      items: ['التحصيل', 'نوع التحصيل']
    },
    {
      title: 'التقارير',
      items: ['حسابات العملاء', 'ملخص حسابات العملاء', 'سجل المبيعات', 'سجل المبيعات حسب الصنف']
    }
  ];
}
