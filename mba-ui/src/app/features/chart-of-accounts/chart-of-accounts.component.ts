import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AccountService } from '../../core/services/account.service';
import { AccountNode, SaveAccountNode, AccountType } from '../../core/models/account.model';

@Component({
  selector: 'app-chart-of-accounts',
  imports: [CommonModule, FormsModule],
  templateUrl: './chart-of-accounts.component.html',
  styleUrl: './chart-of-accounts.component.scss'
})
export class ChartOfAccountsComponent implements OnInit {
  private svc = inject(AccountService);

  tree    = signal<AccountNode[]>([]);
  flat    = signal<AccountNode[]>([]);
  loading = signal(false);
  error   = signal('');

  showForm  = signal(false);
  saving    = signal(false);
  formError = signal('');

  types: AccountType[] = ['Asset','Liability','Equity','Revenue','Expense'];
  typeLabels: Record<AccountType, string> = {
    Asset: 'أصول', Liability: 'خصوم', Equity: 'حقوق ملكية',
    Revenue: 'إيرادات', Expense: 'مصروفات'
  };

  form: SaveAccountNode = this.emptyForm();

  ngOnInit() { this.load(); }

  load() {
    this.loading.set(true);
    this.svc.getTree().subscribe({
      next: t => { this.tree.set(t); this.loading.set(false); },
      error: () => { this.error.set('فشل في تحميل البيانات'); this.loading.set(false); }
    });
    this.svc.getFlat().subscribe(f => this.flat.set(f));
  }

  openNew(parent?: AccountNode) {
    this.form = this.emptyForm();
    if (parent) { this.form.parentId = parent.id; parent.isLeaf = false; }
    this.showForm.set(true);
    this.formError.set('');
  }

  edit(node: AccountNode) {
    this.form = {
      id: node.id, code: node.code, nameAr: node.nameAr, nameEn: node.nameEn,
      accountType: node.accountType, parentId: node.parentId,
      isLeaf: node.isLeaf, openingBalance: node.openingBalance, notes: node.notes
    };
    this.showForm.set(true);
    this.formError.set('');
  }

  save() {
    if (!this.form.code || !this.form.nameAr) {
      this.formError.set('الكود والاسم بالعربي مطلوبان'); return;
    }
    this.saving.set(true);
    this.svc.save(this.form).subscribe({
      next: () => { this.saving.set(false); this.showForm.set(false); this.load(); },
      error: () => { this.saving.set(false); this.formError.set('فشل في الحفظ'); }
    });
  }

  delete(id: string) {
    if (!confirm('هل أنت متأكد من الحذف؟')) return;
    this.svc.delete(id).subscribe({
      next: () => this.load(),
      error: (e) => alert(e.error?.message || 'فشل في الحذف')
    });
  }

  private emptyForm(): SaveAccountNode {
    return { code:'', nameAr:'', nameEn:'', accountType:'Asset',
             parentId: null, isLeaf: true, openingBalance: 0, notes: '' };
  }
}
