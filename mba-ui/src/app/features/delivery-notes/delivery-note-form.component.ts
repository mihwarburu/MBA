import { Component, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TranslatePipe } from '../../core/translate.pipe';

const CUSTOMERS = [
  'شركة الخليج للمقاولات',
  'مجموعة البدر التجارية',
  'مؤسسة الهلال للخدمات',
  'شركة المدار للتطوير',
  'شركة الأمل للاستيراد',
];

const CARRIERS: Record<string, string> = {
  'أ ب ج 1234': 'محمد العمري',
  'د ه و 5678': 'سعد الغامدي',
  'ز ح ط 9012': 'خالد المطيري',
  'ي ك ل 3456': 'فهد الشهري',
};

const DESTINATIONS = ['موقع أ - الرياض', 'موقع ب - جدة', 'موقع ج - الدمام', 'موقع د - مكة'];

@Component({
  selector: 'app-delivery-note-form',
  imports: [CommonModule, FormsModule, TranslatePipe],
  templateUrl: './delivery-note-form.component.html',
  styleUrl: './delivery-note-form.component.scss'
})
export class DeliveryNoteFormComponent {
  private router = inject(Router);

  customers    = CUSTOMERS;
  destinations = DESTINATIONS;
  saved        = signal(false);

  invoiceNumber = signal('DN-2026-008');
  invoiceDate   = signal(new Date().toISOString().slice(0, 10));
  customerId    = signal('');
  plate         = signal('');
  carrier       = signal('');
  destination   = signal('');
  quantity      = signal<number | null>(null);
  salePrice     = signal<number | null>(null);
  carryPrice    = signal<number | null>(null);
  carrierTaxed  = signal(true);

  onPlateChange(val: string) {
    this.plate.set(val);
    this.carrier.set(CARRIERS[val] ?? '');
  }

  clientBeforeTax = computed(() => {
    const q = this.quantity() ?? 0;
    const p = this.salePrice() ?? 0;
    return q * p;
  });
  clientVat  = computed(() => +(this.clientBeforeTax() * 0.15).toFixed(2));
  clientTotal = computed(() => +(this.clientBeforeTax() + this.clientVat()).toFixed(2));

  carrierBeforeTax = computed(() => {
    const q = this.quantity() ?? 0;
    const p = this.carryPrice() ?? 0;
    return q * p;
  });
  carrierVat  = computed(() => this.carrierTaxed() ? +(this.carrierBeforeTax() * 0.15).toFixed(2) : 0);
  carrierTotal = computed(() => +(this.carrierBeforeTax() + this.carrierVat()).toFixed(2));

  fmt(n: number) { return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }

  isValid = computed(() =>
    !!this.customerId() && !!this.plate() && !!this.destination() &&
    (this.quantity() ?? 0) > 0 && (this.salePrice() ?? 0) > 0 && (this.carryPrice() ?? 0) > 0
  );

  save() {
    if (!this.isValid()) return;
    this.saved.set(true);
    setTimeout(() => this.router.navigate(['/delivery-notes']), 1200);
  }

  cancel() { this.router.navigate(['/delivery-notes']); }
}
