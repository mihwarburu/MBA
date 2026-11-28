import { Component, signal, inject } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { TranslateService } from './core/translate.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  private router = inject(Router);
  private ts     = inject(TranslateService);

  open       = signal<string | null>(null);
  collapsed  = signal<boolean>(false);
  pageTitle  = signal('لوحة التحكم');
  darkMode   = signal(false);
  lang       = this.ts.lang;

  t(key: string): string { return this.ts.t(key); }
  toggleLang()           { this.ts.toggleLang(); }

  constructor() {
    this.sync(this.router.url);
    this.router.events.pipe(
      filter(e => e instanceof NavigationEnd)
    ).subscribe((e: any) => this.sync(e.url));
  }

  private sync(url: string) {
    if (url === '/' || url === '')                   {                              this.pageTitle.set('لوحة التحكم'); }
    else if (url.startsWith('/accounts-hub'))         { this.open.set('accounts');  this.pageTitle.set('الحسابات'); }
    else if (url.startsWith('/sales'))                { this.open.set('sales');     this.pageTitle.set('المبيعات'); }
    else if (url.startsWith('/purchases'))            { this.open.set('purchases'); this.pageTitle.set('المشتريات'); }
    else if (url.startsWith('/payables'))             { this.open.set('accounts');  this.pageTitle.set('حسابات الموردين'); }
    else if (url.startsWith('/receivables'))          { this.open.set('accounts');  this.pageTitle.set('حسابات العملاء'); }
    else if (url.startsWith('/payment-vouchers/new')) {                             this.pageTitle.set('سند جديد'); }
    else if (url.startsWith('/payment-vouchers'))     {                             this.pageTitle.set('سندات القبض والصرف'); }
    else if (url.startsWith('/supplier-receipts'))    { this.open.set('purchases'); this.pageTitle.set('سندات الاستلام'); }
    else if (url.startsWith('/delivery-notes/new'))   { this.open.set('sales');     this.pageTitle.set('سند تسليم جديد'); }
    else if (url.startsWith('/delivery-notes'))       { this.open.set('sales');     this.pageTitle.set('سندات التسليم'); }
    else if (url.startsWith('/journal/new'))          { this.open.set('journal');   this.pageTitle.set('قيد جديد'); }
    else if (url.startsWith('/journal'))              { this.open.set('journal');   this.pageTitle.set('قيود اليومية'); }
    else if (url.startsWith('/trial-balance'))        { this.open.set('reports');   this.pageTitle.set('ميزان المراجعة'); }
    else if (url.startsWith('/accounts'))             { this.open.set('master');    this.pageTitle.set('شجرة الحسابات'); }
    else if (url.startsWith('/vendors/new'))          { this.open.set('purchases'); this.pageTitle.set('مورد جديد'); }
    else if (url.startsWith('/vendors'))              { this.open.set('purchases'); this.pageTitle.set('الموردون'); }
    else if (url.startsWith('/customers/new'))        { this.open.set('sales');     this.pageTitle.set('عميل جديد'); }
    else if (url.startsWith('/customers'))            { this.open.set('sales');     this.pageTitle.set('العملاء'); }
    else if (url.startsWith('/carriers/new'))         { this.open.set('accounts');  this.pageTitle.set('ناقل جديد'); }
    else if (url.startsWith('/carriers'))             { this.open.set('accounts');  this.pageTitle.set('الناقلون'); }
    else if (url.startsWith('/vehicles/new'))         { this.open.set('purchases'); this.pageTitle.set('سيارة جديدة'); }
    else if (url.startsWith('/vehicles'))             { this.open.set('purchases'); this.pageTitle.set('السيارات'); }
    else                                              {                             this.pageTitle.set('لوحة التحكم'); }

  }

  toggle(key: string) {
    if (this.collapsed()) {
      this.collapsed.set(false);
      this.open.set(key);
    } else {
      this.open.update(v => v === key ? null : key);
    }
  }

  toggleSidebar() { this.collapsed.update(v => !v); }
  toggleDark()    { this.darkMode.update(v => !v); }
}
