import { Component, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TranslatePipe } from '../../core/translate.pipe';

@Component({
  selector: 'app-vendor-form',
  imports: [CommonModule, FormsModule, TranslatePipe],
  templateUrl: './vendor-form.component.html',
  styleUrl: './vendor-form.component.scss'
})
export class VendorFormComponent {
  private router = inject(Router);
  saved = signal(false);

  name        = signal('');
  contactInfo = signal('');
  taxId       = signal('');
  taxNumber   = signal('');
  country     = signal('المملكة العربية السعودية');
  state       = signal('');
  district    = signal('');
  street      = signal('');
  postal      = signal('');
  shipCountry  = signal('');
  shipState    = signal('');
  shipDistrict = signal('');
  shipStreet   = signal('');
  shipPostal   = signal('');

  isValid = computed(() => !!this.name());

  copyAddress() {
    this.shipCountry.set(this.country());
    this.shipState.set(this.state());
    this.shipDistrict.set(this.district());
    this.shipStreet.set(this.street());
    this.shipPostal.set(this.postal());
  }

  save() {
    if (!this.isValid()) return;
    this.saved.set(true);
    setTimeout(() => this.router.navigate(['/vendors']), 1200);
  }
  cancel() { this.router.navigate(['/vendors']); }
}
