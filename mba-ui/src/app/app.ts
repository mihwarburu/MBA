import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="layout">
      <nav class="sidebar">
        <div class="sidebar-brand">MBA</div>
        <a routerLink="/journal"       routerLinkActive="active" class="nav-link">
          <span class="icon">📒</span> قيود اليومية
        </a>
        <a routerLink="/accounts"      routerLinkActive="active" class="nav-link">
          <span class="icon">🌳</span> شجرة الحسابات
        </a>
        <a routerLink="/trial-balance" routerLinkActive="active" class="nav-link">
          <span class="icon">⚖️</span> ميزان المراجعة
        </a>
      </nav>
      <main class="main-content">
        <router-outlet />
      </main>
    </div>
  `,
  styleUrl: './app.scss'
})
export class App {}
