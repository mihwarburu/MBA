import { Component, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TranslatePipe } from '../../core/translate.pipe';

const VENDORS =['شركة المتحدة للتجارة','مؤسسة الأمل للتوريدات','شركة الخليج للمواد','مؤسسة الرياض للبناء','شركة النور التجارية'];

@Component({
  selector: 'app-carrier-form',
  imports: [CommonModule, FormsModule, TranslatePipe],
  templateUrl: './carrier-form.component.html',
  styleUrl: './carrier-form.component.scss'
})
export class CarrierFormComponent {
  private router = inject(Router);
  saved = signal(false);
  vendors = VENDORS;
  name = signal(''); contactInfo = signal(''); nationalId = signal(''); taxNumber = signal(''); vendorId = signal('');
  country = signal('المملكة العربية السعودية'); state = signal(''); district = signal(''); street = signal(''); postal = signal('');
  shipCountry = signal(''); shipState = signal(''); shipDistrict = signal(''); shipStreet = signal(''); shipPostal = signal('');
  isValid = computed(() => !!this.name());
  copyAddress() { this.shipCountry.set(this.country()); this.shipState.set(this.state()); this.shipDistrict.set(this.district()); this.shipStreet.set(this.street()); this.shipPostal.set(this.postal()); }
  save() { if (!this.isValid()) return; this.saved.set(true); setTimeout(() => this.router.navigate(['/carriers']), 1200); }
  cancel() { this.router.navigate(['/carriers']); }
}
