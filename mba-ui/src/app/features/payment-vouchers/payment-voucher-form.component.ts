import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { inject } from '@angular/core';
import { TranslatePipe } from '../../core/translate.pipe';

@Component({
  selector: 'app-payment-voucher-form',
  imports: [CommonModule, FormsModule, TranslatePipe],
  templateUrl: './payment-voucher-form.component.html',
  styleUrl: './payment-voucher-form.component.scss'
})
export class PaymentVoucherFormComponent {
  private router = inject(Router);

  saved = signal(false);
  accountsOpen = signal(true);

  form = {
    series:      'PAY-',
    date:        '2026-11-28',
    paymentType: 'دفع',
    method:      'حوالة بنكية مصرف الراجحي',
    partyType:   'مورد',
    party:       '',
    partyName:   '',
    fromAccount: '1101111 - مصرف الراجحي - ا',
    currency:    'ريال',
    balance:     97700.17,
  };

  partyTypes = ['مورد', 'عميل', 'موظف', 'جهة حكومية'];
  paymentTypes = ['دفع', 'قبض'];
  methods = [
    'حوالة بنكية مصرف الراجحي',
    'تحويل بنكي - بنك الرياض',
    'شيك - بنك الإنماء',
    'نقد',
  ];

  save() { this.saved.set(true); }
  cancel() { this.router.navigate(['/payment-vouchers']); }

  formatBalance(n: number) {
    return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
}
