import { Component, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TranslatePipe } from '../../core/translate.pipe';

interface PaymentVoucher {
  id: string;
  number: string;
  status: 'مسودة' | 'مؤكد' | 'ملغي';
  type: 'دفع' | 'قبض';
  date: string;
  method: string;
  party: string;
  partyType: 'مورد' | 'عميل';
  amount: number;
}

const VOUCHERS: PaymentVoucher[] = [
  { id:'pv-1', number:'PAY-01075', status:'مسودة', type:'دفع', date:'2026-11-27', method:'حوالة بنكية - مصرف الراجحي', party:'شركة المتحدة للتجارة',    partyType:'مورد',  amount: 32500 },
  { id:'pv-2', number:'PAY-01073', status:'مسودة', type:'دفع', date:'2026-11-24', method:'حوالة بنكية - مصرف الراجحي', party:'مؤسسة الأمل للتوريدات',   partyType:'مورد',  amount: 18200 },
  { id:'pv-3', number:'PAY-01071', status:'مسودة', type:'دفع', date:'2026-11-23', method:'حوالة بنكية - مصرف الراجحي', party:'شركة الخليج للمقاولات',    partyType:'مورد',  amount: 55000 },
  { id:'pv-4', number:'PAY-01070', status:'مسودة', type:'دفع', date:'2026-11-22', method:'حوالة بنكية - مصرف الراجحي', party:'مؤسسة النور التجارية',     partyType:'مورد',  amount: 12750 },
  { id:'pv-5', number:'REC-00412', status:'مؤكد',  type:'قبض', date:'2026-11-20', method:'تحويل بنكي - بنك الرياض',    party:'شركة الأمل للاستيراد',     partyType:'عميل',  amount: 85000 },
  { id:'pv-6', number:'REC-00410', status:'مؤكد',  type:'قبض', date:'2026-11-18', method:'شيك - بنك الإنماء',          party:'مجموعة البدر التجارية',    partyType:'عميل',  amount: 110000 },
  { id:'pv-7', number:'PAY-01068', status:'مؤكد',  type:'دفع', date:'2026-11-15', method:'حوالة بنكية - مصرف الراجحي', party:'شركة المدار للتطوير',      partyType:'مورد',  amount: 35000 },
  { id:'pv-8', number:'REC-00408', status:'ملغي',  type:'قبض', date:'2026-11-10', method:'نقد',                        party:'مؤسسة الهلال للخدمات',     partyType:'عميل',  amount: 9800  },
];

@Component({
  selector: 'app-payment-vouchers',
  imports: [CommonModule, FormsModule, TranslatePipe],
  templateUrl: './payment-vouchers.component.html',
  styleUrl: './payment-vouchers.component.scss'
})
export class PaymentVouchersComponent {
  private router = inject(Router);
  search    = signal('');
  typeFilter = signal('');

  rows = computed(() => {
    let data = [...VOUCHERS].sort((a, b) => b.date.localeCompare(a.date));
    if (this.search())     data = data.filter(v => v.number.includes(this.search()) || v.party.includes(this.search()));
    if (this.typeFilter()) data = data.filter(v => v.type === this.typeFilter());
    return data;
  });

  statusClass(s: string) {
    return { 'مسودة': 'badge-draft', 'مؤكد': 'badge-confirmed', 'ملغي': 'badge-cancelled' }[s] ?? '';
  }

  typeClass(t: string) {
    return t === 'قبض' ? 'badge-receipt' : 'badge-payment';
  }

  formatAmount(n: number) {
    return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }

  newVoucher() { this.router.navigate(['/payment-vouchers/new']); }
}
