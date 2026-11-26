export type AccountType = 'Asset' | 'Liability' | 'Equity' | 'Revenue' | 'Expense';

export interface AccountNode {
  id: string;
  code: string;
  nameAr: string;
  nameEn: string;
  accountType: AccountType;
  accountTypeName: string;
  parentId: string | null;
  parentName: string | null;
  isLeaf: boolean;
  openingBalance: number;
  notes: string;
  children: AccountNode[];
}

export interface SaveAccountNode {
  id?: string;
  code: string;
  nameAr: string;
  nameEn: string;
  accountType: AccountType;
  parentId: string | null;
  isLeaf: boolean;
  openingBalance: number;
  notes: string;
}
