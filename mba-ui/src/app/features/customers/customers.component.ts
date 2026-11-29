import { Component, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { TranslatePipe } from '../../core/translate.pipe';

export interface Customer {
  id: string; name: string; taxId: string; contactInfo: string; city: string; isActive: boolean;
}

const MOCK: Customer[] = [
  { id:'c1', name:'شركة الخليج للمقاولات',   taxId:'310112233445566', contactInfo:'0556789012', city:'الرياض',       isActive:true  },
  { id:'c2', name:'مجموعة البدر التجارية',   taxId:'310223344556677', contactInfo:'0501122334', city:'جدة',           isActive:true  },
  { id:'c3', name:'مؤسسة الهلال للخدمات',   taxId:'310334455667788', contactInfo:'0133456789', city:'الدمام',        isActive:true  },
  { id:'c4', name:'شركة المدار للتطوير',     taxId:'310445566778899', contactInfo:'0509988776', city:'الرياض',        isActive:true  },
  { id:'c5', name:'شركة الأمل للاستيراد',    taxId:'310556677889900', contactInfo:'0501234123', city:'مكة المكرمة',  isActive:false },
];

@Component({
  selector: 'app-customers',
  imports: [CommonModule, FormsModule, RouterLink, TranslatePipe],
  templateUrl: './customers.component.html',
  styleUrl: './customers.component.scss'
})
export class CustomersComponent {
  private router = inject(Router);
  search = signal('');
  rows = computed(() => {
    const q = this.search().toLowerCase();
    return MOCK.filter(c => !q || c.name.includes(q) || c.taxId.includes(q));
  });
  avatar(name: string) { return name[0]; }
  newCustomer() { this.router.navigate(['/customers/new']); }
}
