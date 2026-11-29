import { Component, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { TranslatePipe } from '../../core/translate.pipe';

export interface Vendor {
  id: string; name: string; taxId: string; contactInfo: string; city: string; isActive: boolean;
}

const MOCK: Vendor[] = [
  { id:'v1', name:'شركة المتحدة للتجارة',    taxId:'300345678901234', contactInfo:'0112223344', city:'الرياض',       isActive:true  },
  { id:'v2', name:'مؤسسة الأمل للتوريدات',   taxId:'300123456789012', contactInfo:'0509876543', city:'جدة',           isActive:true  },
  { id:'v3', name:'شركة الخليج للمواد',       taxId:'300567890123456', contactInfo:'0133445566', city:'الدمام',        isActive:true  },
  { id:'v4', name:'مؤسسة الرياض للبناء',     taxId:'300890123456789', contactInfo:'0501234567', city:'الرياض',        isActive:false },
  { id:'v5', name:'شركة النور التجارية',      taxId:'300234567890123', contactInfo:'0125678901', city:'مكة المكرمة',  isActive:true  },
];

@Component({
  selector: 'app-vendors',
  imports: [CommonModule, FormsModule, RouterLink, TranslatePipe],
  templateUrl: './vendors.component.html',
  styleUrl: './vendors.component.scss'
})
export class VendorsComponent {
  private router = inject(Router);
  search = signal('');
  rows = computed(() => {
    const q = this.search().toLowerCase();
    return MOCK.filter(v => !q || v.name.includes(q) || v.taxId.includes(q));
  });
  avatar(name: string) { return name[0]; }
  newVendor() { this.router.navigate(['/vendors/new']); }
}
