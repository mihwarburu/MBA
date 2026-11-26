export interface JournalEntryLine {
  id: string;
  accountNodeId: string;
  accountCode: string;
  accountNameAr: string;
  accountNameEn: string;
  debit: number;
  credit: number;
  notes: string;
}

export interface JournalEntry {
  id: string;
  entryNumber: string;
  date: string;
  descriptionAr: string;
  descriptionEn: string;
  source: string;
  createdByName: string;
  createdAt: string;
  totalDebit: number;
  totalCredit: number;
  lines: JournalEntryLine[];
}

export interface SaveJournalEntryLine {
  accountNodeId: string;
  debit: number;
  credit: number;
  notes: string;
}

export interface SaveJournalEntry {
  date: string;
  descriptionAr: string;
  descriptionEn: string;
  lines: SaveJournalEntryLine[];
}

export interface PagedResult<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface TrialBalanceRow {
  accountId: string;
  code: string;
  nameAr: string;
  nameEn: string;
  accountType: string;
  openingBalance: number;
  totalDebit: number;
  totalCredit: number;
  closingBalance: number;
}
