import { Component, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { TranslatePipe } from '../../core/translate.pipe';

export interface Vehicle {
  id: string; plateNumber: string; carrierName: string; notes: string;
}

const MOCK: Vehicle[] = [
  { id:'vh1', plateNumber:'أ ب ج 1234', carrierName:'محمد العمري',  notes:'سيارة رئيسية' },
  { id:'vh2', plateNumber:'د ه و 5678', carrierName:'سعد الغامدي', notes:'' },
  { id:'vh3', plateNumber:'ز ح ط 9012', carrierName:'خالد المطيري', notes:'' },
  { id:'vh4', plateNumber:'ي ك ل 3456', carrierName:'فهد الشهري',  notes:'' },
  { id:'vh5', plateNumber:'م ن س 7890', carrierName:'محمد العمري',  notes:'سيارة ثانوية' },
];

@Component({
  selector: 'app-vehicles',
  imports: [CommonModule, FormsModule, RouterLink, TranslatePipe],
  templateUrl: './vehicles.component.html',
  styleUrl: './vehicles.component.scss'
})
export class VehiclesComponent {
  private router = inject(Router);
  search = signal('');
  rows = computed(() => {
    const q = this.search().toLowerCase();
    return MOCK.filter(v => !q || v.plateNumber.includes(q) || v.carrierName.includes(q));
  });
  newVehicle() { this.router.navigate(['/vehicles/new']); }
}
