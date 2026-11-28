import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { JournalService } from '../../core/services/journal.service';
import { TranslatePipe } from '../../core/translate.pipe';
import { AccountService } from '../../core/services/account.service';
import { AccountNode } from '../../core/models/account.model';
import { SaveJournalEntryLine } from '../../core/models/journal.model';

@Component({
  selector: 'app-journal-form',
  imports: [CommonModule, FormsModule, TranslatePipe],
  templateUrl: './journal-form.component.html',
  styleUrl: './journal-form.component.scss'
})
export class JournalFormComponent implements OnInit {
  private svc     = inject(JournalService);
  private acctSvc = inject(AccountService);
  private router  = inject(Router);

  accounts = signal<AccountNode[]>([]);
  saving   = signal(false);
  error    = signal('');

  date          = new Date().toISOString().slice(0,10);
  descriptionAr = '';
  descriptionEn = '';
  lines: SaveJournalEntryLine[] = [
    { accountNodeId: '', debit: 0, credit: 0, notes: '' },
    { accountNodeId: '', debit: 0, credit: 0, notes: '' }
  ];

  get totalDebit()  { return this.lines.reduce((s, l) => s + (l.debit  || 0), 0); }
  get totalCredit() { return this.lines.reduce((s, l) => s + (l.credit || 0), 0); }
  get balanced()    { return Math.abs(this.totalDebit - this.totalCredit) < 0.001; }

  ngOnInit() {
    this.acctSvc.getFlat().subscribe(a => this.accounts.set(a.filter(x => x.isLeaf)));
  }

  addLine() {
    this.lines.push({ accountNodeId: '', debit: 0, credit: 0, notes: '' });
  }

  removeLine(i: number) {
    if (this.lines.length > 2) this.lines.splice(i, 1);
  }

  save() {
    this.error.set('');
    if (!this.date) { this.error.set('التاريخ مطلوب'); return; }
    if (!this.descriptionAr) { this.error.set('البيان مطلوب'); return; }
    const validLines = this.lines.filter(l => l.accountNodeId && (l.debit || l.credit));
    if (validLines.length < 2) { this.error.set('يجب إدخال سطرين على الأقل'); return; }
    if (!this.balanced) { this.error.set('القيد غير متوازن: المدين يجب أن يساوي الدائن'); return; }

    this.saving.set(true);
    this.svc.create({
      date: this.date,
      descriptionAr: this.descriptionAr,
      descriptionEn: this.descriptionEn,
      lines: validLines
    }).subscribe({
      next: () => this.router.navigate(['/journal']),
      error: (e) => {
        this.saving.set(false);
        this.error.set(e.error?.message || 'فشل في الحفظ');
      }
    });
  }

  cancel() { this.router.navigate(['/journal']); }
}
