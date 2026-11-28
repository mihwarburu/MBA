import { Component, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { TranslatePipe } from '../../core/translate.pipe';

export type NoteStatus = 'مطابق' | 'بانتظار الأصل';

export interface DeliveryNote {
  id: string;
  number: string;
  date: string;
  customer: string;
  carrier: string;
  plate: string;
  qtyM3: number;
  salePrice: number;
  totalBeforeTax: number;
  vat: number;
  totalAfterTax: number;
  status: NoteStatus;
}

const MOCK: DeliveryNote[] = [
  { id:'dn-1', number:'DN-2026-007', date:'2026-11-27', customer:'شركة الخليج للمقاولات',   carrier:'محمد العمري',  plate:'أ ب ج 1234', qtyM3:15.5,  salePrice:280, totalBeforeTax:4340,   vat:651.00,  totalAfterTax:4991.00,  status:'مطابق'        },
  { id:'dn-2', number:'DN-2026-006', date:'2026-11-26', customer:'مجموعة البدر التجارية',   carrier:'سعد الغامدي',  plate:'د ه و 5678', qtyM3:22.0,  salePrice:280, totalBeforeTax:6160,   vat:924.00,  totalAfterTax:7084.00,  status:'مطابق'        },
  { id:'dn-3', number:'DN-2026-005', date:'2026-11-25', customer:'مؤسسة الهلال للخدمات',   carrier:'خالد المطيري', plate:'ز ح ط 9012', qtyM3:18.75, salePrice:280, totalBeforeTax:5250,   vat:787.50,  totalAfterTax:6037.50,  status:'بانتظار الأصل' },
  { id:'dn-4', number:'DN-2026-004', date:'2026-11-24', customer:'شركة المدار للتطوير',     carrier:'فهد الشهري',   plate:'ي ك ل 3456', qtyM3:30.0,  salePrice:290, totalBeforeTax:8700,   vat:1305.00, totalAfterTax:10005.00, status:'مطابق'        },
  { id:'dn-5', number:'DN-2026-003', date:'2026-11-22', customer:'شركة الأمل للاستيراد',    carrier:'محمد العمري',  plate:'أ ب ج 1234', qtyM3:12.5,  salePrice:280, totalBeforeTax:3500,   vat:525.00,  totalAfterTax:4025.00,  status:'بانتظار الأصل' },
  { id:'dn-6', number:'DN-2026-002', date:'2026-11-20', customer:'شركة الخليج للمقاولات',   carrier:'سعد الغامدي',  plate:'د ه و 5678', qtyM3:25.0,  salePrice:280, totalBeforeTax:7000,   vat:1050.00, totalAfterTax:8050.00,  status:'مطابق'        },
  { id:'dn-7', number:'DN-2026-001', date:'2026-11-18', customer:'مجموعة البدر التجارية',   carrier:'خالد المطيري', plate:'ز ح ط 9012', qtyM3:20.0,  salePrice:280, totalBeforeTax:5600,   vat:840.00,  totalAfterTax:6440.00,  status:'بانتظار الأصل' },
];

@Component({
  selector: 'app-delivery-notes',
  imports: [CommonModule, FormsModule, RouterLink, TranslatePipe],
  templateUrl: './delivery-notes.component.html',
  styleUrl: './delivery-notes.component.scss'
})
export class DeliveryNotesComponent {
  private router = inject(Router);
  search   = signal('');
  dateFrom = signal('');
  dateTo   = signal('');
  status   = signal('');

  rows = computed(() => {
    let data = [...MOCK];
    if (this.search())   data = data.filter(n =>
      n.number.includes(this.search()) || n.customer.includes(this.search()) || n.plate.includes(this.search()));
    if (this.dateFrom()) data = data.filter(n => n.date >= this.dateFrom());
    if (this.dateTo())   data = data.filter(n => n.date <= this.dateTo());
    if (this.status())   data = data.filter(n => n.status === this.status());
    return data;
  });

  grandTotal = computed(() => this.rows().reduce((s, n) => s + n.totalAfterTax, 0));

  fmt(n: number) { return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }
  statusClass(s: NoteStatus) { return s === 'مطابق' ? 'badge-matched' : 'badge-pending'; }
  newNote() { this.router.navigate(['/delivery-notes/new']); }
}
