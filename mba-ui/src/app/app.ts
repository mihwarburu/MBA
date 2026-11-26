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
  open      = signal<string | null>(null);
  collapsed = signal<boolean>(false);

  constructor() {
    this.syncOpen(this.router.url);
    this.router.events.pipe(
      filter(e => e instanceof NavigationEnd)
    ).subscribe((e: any) => this.syncOpen(e.url));
  }

  private syncOpen(url: string) {
    if (url.startsWith('/journal'))            this.open.set('journal');
    else if (url.startsWith('/trial-balance')) this.open.set('reports');
    else if (url.startsWith('/accounts'))      this.open.set('master');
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
}
