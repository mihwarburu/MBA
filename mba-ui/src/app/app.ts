import { Component, signal, inject } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  private router = inject(Router);
  open       = signal<string | null>(null);
  collapsed  = signal<boolean>(false);
  pageTitle  = signal('لوحة التحكم');
  darkMode   = signal(false);

  constructor() {
    this.sync(this.router.url);
    this.router.events.pipe(
      filter(e => e instanceof NavigationEnd)
    ).subscribe((e: any) => this.sync(e.url));
  }

  private sync(url: string) {
    if (url.startsWith('/journal/new'))        { this.open.set('journal');  this.pageTitle.set('قيد جديد'); }
    else if (url.startsWith('/journal'))       { this.open.set('journal');  this.pageTitle.set('قيود اليومية'); }
    else if (url.startsWith('/trial-balance')) { this.open.set('reports');  this.pageTitle.set('ميزان المراجعة'); }
    else if (url.startsWith('/accounts'))      { this.open.set('master');   this.pageTitle.set('شجرة الحسابات'); }
    else                                       {                             this.pageTitle.set('لوحة التحكم'); }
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
