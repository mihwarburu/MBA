import { Component, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TranslatePipe } from '../../core/translate.pipe';

const CARRIERS =['محمد العمري','سعد الغامدي','خالد المطيري','فهد الشهري'];

@Component({
  selector: 'app-vehicle-form',
  imports: [CommonModule, FormsModule, TranslatePipe],
  templateUrl: './vehicle-form.component.html',
  styleUrl: './vehicle-form.component.scss'
})
export class VehicleFormComponent {
  private router = inject(Router);
  saved = signal(false);
  carriers = CARRIERS;
  plateNumber = signal(''); carrierId = signal(''); notes = signal('');
  isValid = computed(() => !!this.plateNumber() && !!this.carrierId());
  save() { if (!this.isValid()) return; this.saved.set(true); setTimeout(() => this.router.navigate(['/vehicles']), 1200); }
  cancel() { this.router.navigate(['/vehicles']); }
}
