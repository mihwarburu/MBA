import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { JournalService } from '../../core/services/journal.service';
import { TranslatePipe } from '../../core/translate.pipe';
import { JournalEntry, PagedResult } from '../../core/models/journal.model';

@Component({
  selector: 'app-journal-list',
  imports: [CommonModule, RouterLink, FormsModule, TranslatePipe],
  templateUrl: './journal-list.component.html',
  styleUrl: './journal-list.component.scss'
})
export class JournalListComponent implements OnInit {
  private svc = inject(JournalService);

  result  = signal<PagedResult<JournalEntry> | null>(null);
  loading = signal(false);

  from     = '';
  to       = '';
  page     = 1;
  pageSize = 20;

  ngOnInit() { this.load(); }

  load() {
    this.loading.set(true);
    this.svc.getPaged(this.from || undefined, this.to || undefined, this.page, this.pageSize)
      .subscribe({
        next: r  => { this.result.set(r); this.loading.set(false); },
        error: () => this.loading.set(false)
      });
  }

  search() { this.page = 1; this.load(); }

  goPage(p: number) { this.page = p; this.load(); }

  delete(id: string) {
    if (!confirm('حذف هذا القيد؟')) return;
    this.svc.delete(id).subscribe(() => this.load());
  }

  get pages(): number[] {
    const total = this.result()?.totalPages ?? 0;
    return Array.from({ length: total }, (_, i) => i + 1);
  }
}
