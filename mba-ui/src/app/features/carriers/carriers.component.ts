import { Component, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { TranslatePipe } from '../../core/translate.pipe';

export interface Carrier {
  id: string; name: string; nationalId: string; contactInfo: string; city: string; linkedVendor: string; isActive: boolean;
}

const MOCK: Carrier[] = [
  { id:'cr1', name:'محمد العمري',  nationalId:'1098765432', contactInfo:'0501234567', city:'الرياض', linkedVendor:'شركة المتحدة للتجارة', isActive:true },
  { id:'cr2', name:'سعد الغامدي', nationalId:'1234567890', contactInfo:'0509876543', city:'جدة',     linkedVendor:'مؤسسة الأمل للتوريدات', isActive:true },
  { id:'cr3', name:'خالد المطيري', nationalId:'1876543210', contactInfo:'0551234567', city:'الدمام', linkedVendor:'شركة الخليج للمواد', isActive:true },
  { id:'cr4', name:'فهد الشهري',  nationalId:'1543210987', contactInfo:'0502345678', city:'الرياض', linkedVendor:'',                        isActive:true },
];

@Component({
  selector: 'app-carriers',
  imports: [CommonModule, FormsModule, RouterLink, TranslatePipe],
  templateUrl: './carriers.component.html',
  styleUrl: './carriers.component.scss'
})
export class CarriersComponent {
  private router = inject(Router);
  search = signal('');
  rows = computed(() => {
    const q = this.search().toLowerCase();
    return MOCK.filter(c => !q || c.name.includes(q) || c.nationalId.includes(q));
  });
  avatar(name: string) { return name[0]; }
  newCarrier() { this.router.navigate(['/carriers/new']); }
}
