import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { JournalService } from '../../core/services/journal.service';
import { TrialBalanceRow } from '../../core/models/journal.model';

@Component({
  selector: 'app-trial-balance',
  imports: [CommonModule, FormsModule],
  templateUrl: './trial-balance.component.html',
  styleUrl: './trial-balance.component.scss'
})
export class TrialBalanceComponent {
  private svc = inject(JournalService);

  rows    = signal<TrialBalanceRow[]>([]);
  loading = signal(false);
  error   = signal('');

  from = new Date(new Date().getFullYear(), 0, 1).toISOString().slice(0,10);
  to   = new Date().toISOString().slice(0,10);

  totalDebit   = computed(() => this.rows().reduce((s, r) => s + r.totalDebit,    0));
  totalCredit  = computed(() => this.rows().reduce((s, r) => s + r.totalCredit,   0));
  totalClosing = computed(() => this.rows().reduce((s, r) => s + r.closingBalance, 0));

  load() {
    this.loading.set(true);
    this.svc.getTrialBalance(this.from, this.to).subscribe({
      next: r  => { this.rows.set(r.filter(x => x.totalDebit || x.totalCredit || x.openingBalance));
                    this.loading.set(false); },
      error: () => { this.error.set('فشل في تحميل البيانات'); this.loading.set(false); }
    });
  }

  typeLabel(t: string): string {
    const map: Record<string, string> = {
      Asset: 'أصول', Liability: 'خصوم', Equity: 'حقوق ملكية',
      Revenue: 'إيرادات', Expense: 'مصروفات'
    };
    return map[t] ?? t;
  }
}
