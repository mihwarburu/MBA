import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslatePipe } from '../../core/translate.pipe';

export interface SupplierReceipt {
  id: string;
  number: string;
  date: string;
  supplier: string;
  material: string;
  carrier: string;
  plate: string;
  weightTons: number;
  beforeTax: number;
  vat: number;
  afterTax: number;
}

const MOCK: SupplierReceipt[] = [
  { id:'sr-1', number:'RV-2026-007', date:'2026-11-25', supplier:'شركة المتحدة للتجارة',      material:'رمل',   carrier:'محمد العمري',   plate:'أ ب ج 1234', weightTons:25.500, beforeTax:8500.00,  vat:1275.00,  afterTax:9775.00  },
  { id:'sr-2', number:'RV-2026-006', date:'2026-11-23', supplier:'مؤسسة الأمل للتوريدات',   material:'حجر',   carrier:'سعد الغامدي',   plate:'د ه و 5678', weightTons:18.750, beforeTax:6250.00,  vat:937.50,   afterTax:7187.50  },
  { id:'sr-3', number:'RV-2026-005', date:'2026-11-20', supplier:'شركة الخليج للمواد',       material:'إسمنت', carrier:'خالد المطيري',  plate:'ز ح ط 9012', weightTons:32.000, beforeTax:12800.00, vat:1920.00,  afterTax:14720.00 },
  { id:'sr-4', number:'RV-2026-004', date:'2026-11-18', supplier:'مؤسسة الرياض للبناء',     material:'رمل',   carrier:'فهد الشهري',    plate:'ي ك ل 3456', weightTons:15.250, beforeTax:5087.50,  vat:763.13,   afterTax:5850.63  },
  { id:'sr-5', number:'RV-2026-003', date:'2026-11-15', supplier:'شركة النور التجارية',      material:'حجر',   carrier:'محمد العمري',   plate:'أ ب ج 1234', weightTons:22.000, beforeTax:7700.00,  vat:1155.00,  afterTax:8855.00  },
  { id:'sr-6', number:'RV-2026-002', date:'2026-11-10', supplier:'شركة المتحدة للتجارة',      material:'رمل',   carrier:'سعد الغامدي',   plate:'د ه و 5678', weightTons:28.500, beforeTax:9975.00,  vat:1496.25,  afterTax:11471.25 },
  { id:'sr-7', number:'RV-2026-001', date:'2026-11-05', supplier:'مؤسسة الأمل للتوريدات',   material:'إسمنت', carrier:'خالد المطيري',  plate:'ز ح ط 9012', weightTons:12.000, beforeTax:4800.00,  vat:720.00,   afterTax:5520.00  },
];

const SUPPLIERS = [...new Set(MOCK.map(r => r.supplier))];

@Component({
  selector: 'app-supplier-receipts',
  imports: [CommonModule, FormsModule, TranslatePipe],
  templateUrl: './supplier-receipts.component.html',
  styleUrl: './supplier-receipts.component.scss'
})
export class SupplierReceiptsComponent {
  suppliers   = SUPPLIERS;
  supplier    = signal('');
  dateFrom    = signal('');
  dateTo      = signal('');
  search      = signal('');
  printReceipt = signal<SupplierReceipt | null>(null);

  rows = computed(() => {
    let data = [...MOCK];
    if (this.supplier())  data = data.filter(r => r.supplier === this.supplier());
    if (this.dateFrom())  data = data.filter(r => r.date >= this.dateFrom());
    if (this.dateTo())    data = data.filter(r => r.date <= this.dateTo());
    if (this.search())    data = data.filter(r =>
      r.number.includes(this.search()) || r.supplier.includes(this.search()));
    return data;
  });

  totals = computed(() => ({
    weight:    this.rows().reduce((s, r) => s + r.weightTons, 0),
    beforeTax: this.rows().reduce((s, r) => s + r.beforeTax, 0),
    vat:       this.rows().reduce((s, r) => s + r.vat, 0),
    afterTax:  this.rows().reduce((s, r) => s + r.afterTax, 0),
  }));

  fmt(n: number, d = 2) { return n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }); }
  openPrint(r: SupplierReceipt) { this.printReceipt.set(r); }
  closePrint() { this.printReceipt.set(null); }
  doPrint() { window.print(); }
}
