import { AccountNode } from '../models/account.model';
import { JournalEntry, TrialBalanceRow } from '../models/journal.model';

// ─────────────────────────────────────────
// Chart of Accounts (flat list)
// ─────────────────────────────────────────
export const ACCOUNTS_FLAT: AccountNode[] = [
  // ── Assets ──
  { id:'ac-1',   code:'1',     nameAr:'الأصول',               nameEn:'Assets',               accountType:'Asset',     accountTypeName:'أصول',          parentId:null,    parentName:null,                   isLeaf:false, openingBalance:0,       notes:'', children:[] },
  { id:'ac-11',  code:'1.1',   nameAr:'الأصول المتداولة',       nameEn:'Current Assets',       accountType:'Asset',     accountTypeName:'أصول',          parentId:'ac-1',  parentName:'الأصول',               isLeaf:false, openingBalance:0,       notes:'', children:[] },
  { id:'ac-111', code:'1.1.1', nameAr:'النقد وما في حكمه',      nameEn:'Cash & Equivalents',   accountType:'Asset',     accountTypeName:'أصول',          parentId:'ac-11', parentName:'الأصول المتداولة',     isLeaf:true,  openingBalance:450000,  notes:'', children:[] },
  { id:'ac-112', code:'1.1.2', nameAr:'حسابات القبض',           nameEn:'Accounts Receivable',  accountType:'Asset',     accountTypeName:'أصول',          parentId:'ac-11', parentName:'الأصول المتداولة',     isLeaf:true,  openingBalance:85000,   notes:'', children:[] },
  { id:'ac-113', code:'1.1.3', nameAr:'المخزون',                nameEn:'Inventory',            accountType:'Asset',     accountTypeName:'أصول',          parentId:'ac-11', parentName:'الأصول المتداولة',     isLeaf:true,  openingBalance:150000,  notes:'', children:[] },
  { id:'ac-12',  code:'1.2',   nameAr:'الأصول الثابتة',         nameEn:'Fixed Assets',         accountType:'Asset',     accountTypeName:'أصول',          parentId:'ac-1',  parentName:'الأصول',               isLeaf:false, openingBalance:0,       notes:'', children:[] },
  { id:'ac-121', code:'1.2.1', nameAr:'المباني والمنشآت',       nameEn:'Buildings',            accountType:'Asset',     accountTypeName:'أصول',          parentId:'ac-12', parentName:'الأصول الثابتة',       isLeaf:true,  openingBalance:850000,  notes:'', children:[] },
  { id:'ac-122', code:'1.2.2', nameAr:'الأثاث والمعدات',        nameEn:'Furniture & Equipment',accountType:'Asset',     accountTypeName:'أصول',          parentId:'ac-12', parentName:'الأصول الثابتة',       isLeaf:true,  openingBalance:75000,   notes:'', children:[] },

  // ── Liabilities ──
  { id:'ac-2',   code:'2',     nameAr:'الخصوم',                 nameEn:'Liabilities',          accountType:'Liability', accountTypeName:'خصوم',          parentId:null,    parentName:null,                   isLeaf:false, openingBalance:0,       notes:'', children:[] },
  { id:'ac-21',  code:'2.1',   nameAr:'الخصوم المتداولة',       nameEn:'Current Liabilities',  accountType:'Liability', accountTypeName:'خصوم',          parentId:'ac-2',  parentName:'الخصوم',               isLeaf:false, openingBalance:0,       notes:'', children:[] },
  { id:'ac-211', code:'2.1.1', nameAr:'حسابات الدفع',           nameEn:'Accounts Payable',     accountType:'Liability', accountTypeName:'خصوم',          parentId:'ac-21', parentName:'الخصوم المتداولة',     isLeaf:true,  openingBalance:65000,   notes:'', children:[] },
  { id:'ac-212', code:'2.1.2', nameAr:'قروض قصيرة الأجل',      nameEn:'Short-term Loans',     accountType:'Liability', accountTypeName:'خصوم',          parentId:'ac-21', parentName:'الخصوم المتداولة',     isLeaf:true,  openingBalance:120000,  notes:'', children:[] },
  { id:'ac-22',  code:'2.2',   nameAr:'الخصوم طويلة الأجل',    nameEn:'Long-term Liabilities',accountType:'Liability', accountTypeName:'خصوم',          parentId:'ac-2',  parentName:'الخصوم',               isLeaf:false, openingBalance:0,       notes:'', children:[] },
  { id:'ac-221', code:'2.2.1', nameAr:'قروض طويلة الأجل',      nameEn:'Long-term Loans',      accountType:'Liability', accountTypeName:'خصوم',          parentId:'ac-22', parentName:'الخصوم طويلة الأجل',   isLeaf:true,  openingBalance:450000,  notes:'', children:[] },

  // ── Equity ──
  { id:'ac-3',   code:'3',     nameAr:'حقوق الملكية',           nameEn:'Equity',               accountType:'Equity',    accountTypeName:'حقوق ملكية',    parentId:null,    parentName:null,                   isLeaf:false, openingBalance:0,       notes:'', children:[] },
  { id:'ac-31',  code:'3.1',   nameAr:'رأس المال',              nameEn:'Capital',              accountType:'Equity',    accountTypeName:'حقوق ملكية',    parentId:'ac-3',  parentName:'حقوق الملكية',          isLeaf:true,  openingBalance:850000,  notes:'', children:[] },
  { id:'ac-32',  code:'3.2',   nameAr:'الأرباح المحتجزة',       nameEn:'Retained Earnings',    accountType:'Equity',    accountTypeName:'حقوق ملكية',    parentId:'ac-3',  parentName:'حقوق الملكية',          isLeaf:true,  openingBalance:125000,  notes:'', children:[] },

  // ── Revenue ──
  { id:'ac-4',   code:'4',     nameAr:'الإيرادات',              nameEn:'Revenue',              accountType:'Revenue',   accountTypeName:'إيرادات',       parentId:null,    parentName:null,                   isLeaf:false, openingBalance:0,       notes:'', children:[] },
  { id:'ac-41',  code:'4.1',   nameAr:'إيرادات المبيعات',       nameEn:'Sales Revenue',        accountType:'Revenue',   accountTypeName:'إيرادات',       parentId:'ac-4',  parentName:'الإيرادات',             isLeaf:true,  openingBalance:0,       notes:'', children:[] },
  { id:'ac-42',  code:'4.2',   nameAr:'إيرادات الخدمات',        nameEn:'Service Revenue',      accountType:'Revenue',   accountTypeName:'إيرادات',       parentId:'ac-4',  parentName:'الإيرادات',             isLeaf:true,  openingBalance:0,       notes:'', children:[] },

  // ── Expenses ──
  { id:'ac-5',   code:'5',     nameAr:'المصروفات',              nameEn:'Expenses',             accountType:'Expense',   accountTypeName:'مصروفات',       parentId:null,    parentName:null,                   isLeaf:false, openingBalance:0,       notes:'', children:[] },
  { id:'ac-51',  code:'5.1',   nameAr:'الرواتب والأجور',        nameEn:'Salaries',             accountType:'Expense',   accountTypeName:'مصروفات',       parentId:'ac-5',  parentName:'المصروفات',             isLeaf:true,  openingBalance:0,       notes:'', children:[] },
  { id:'ac-52',  code:'5.2',   nameAr:'الإيجار',                nameEn:'Rent',                 accountType:'Expense',   accountTypeName:'مصروفات',       parentId:'ac-5',  parentName:'المصروفات',             isLeaf:true,  openingBalance:0,       notes:'', children:[] },
  { id:'ac-53',  code:'5.3',   nameAr:'الكهرباء والماء',        nameEn:'Utilities',            accountType:'Expense',   accountTypeName:'مصروفات',       parentId:'ac-5',  parentName:'المصروفات',             isLeaf:true,  openingBalance:0,       notes:'', children:[] },
  { id:'ac-54',  code:'5.4',   nameAr:'مصروفات إدارية',         nameEn:'Admin Expenses',       accountType:'Expense',   accountTypeName:'مصروفات',       parentId:'ac-5',  parentName:'المصروفات',             isLeaf:true,  openingBalance:0,       notes:'', children:[] },
];

function buildTree(flat: AccountNode[], parentId: string | null): AccountNode[] {
  return flat
    .filter(n => n.parentId === parentId)
    .map(n => ({ ...n, children: buildTree(flat, n.id) }));
}
export const ACCOUNTS_TREE: AccountNode[] = buildTree(ACCOUNTS_FLAT, null);

// ─────────────────────────────────────────
// Journal Entries (25 balanced entries)
// ─────────────────────────────────────────
export const JOURNAL_ENTRIES: JournalEntry[] = [
  {
    id:'je-001', entryNumber:'QD-2026-001', date:'2026-01-05',
    descriptionAr:'مبيعات بضاعة لشركة النور التجارية',
    descriptionEn:'Sales – Al-Nour Trading', source:'مبيعات',
    createdByName:'أحمد خالد', createdAt:'2026-01-05T09:15:00',
    totalDebit:55000, totalCredit:55000,
    lines:[
      { id:'l-001-1', accountNodeId:'ac-112', accountCode:'1.1.2', accountNameAr:'حسابات القبض',    accountNameEn:'Accounts Receivable', debit:55000, credit:0,     notes:'شركة النور التجارية' },
      { id:'l-001-2', accountNodeId:'ac-41',  accountCode:'4.1',   accountNameAr:'إيرادات المبيعات', accountNameEn:'Sales Revenue',       debit:0,     credit:55000, notes:'' },
    ]
  },
  {
    id:'je-002', entryNumber:'QD-2026-002', date:'2026-01-07',
    descriptionAr:'دفع إيجار مكتب يناير 2026',
    descriptionEn:'Office Rent – January 2026', source:'إيجار',
    createdByName:'سارة محمد', createdAt:'2026-01-07T10:00:00',
    totalDebit:12000, totalCredit:12000,
    lines:[
      { id:'l-002-1', accountNodeId:'ac-52',  accountCode:'5.2',   accountNameAr:'الإيجار',          accountNameEn:'Rent',                debit:12000, credit:0,     notes:'يناير 2026' },
      { id:'l-002-2', accountNodeId:'ac-111', accountCode:'1.1.1', accountNameAr:'النقد وما في حكمه',accountNameEn:'Cash & Equivalents',  debit:0,     credit:12000, notes:'' },
    ]
  },
  {
    id:'je-003', entryNumber:'QD-2026-003', date:'2026-01-31',
    descriptionAr:'دفع رواتب موظفي يناير 2026',
    descriptionEn:'Staff Salaries – January 2026', source:'رواتب',
    createdByName:'سارة محمد', createdAt:'2026-01-31T14:00:00',
    totalDebit:35000, totalCredit:35000,
    lines:[
      { id:'l-003-1', accountNodeId:'ac-51',  accountCode:'5.1',   accountNameAr:'الرواتب والأجور',  accountNameEn:'Salaries',            debit:35000, credit:0,     notes:'يناير 2026 – 7 موظفين' },
      { id:'l-003-2', accountNodeId:'ac-111', accountCode:'1.1.1', accountNameAr:'النقد وما في حكمه',accountNameEn:'Cash & Equivalents',  debit:0,     credit:35000, notes:'' },
    ]
  },
  {
    id:'je-004', entryNumber:'QD-2026-004', date:'2026-02-03',
    descriptionAr:'خدمات استشارية مقدمة لشركة المدار',
    descriptionEn:'Consulting Services – Al-Madar Co.', source:'خدمات',
    createdByName:'أحمد خالد', createdAt:'2026-02-03T11:30:00',
    totalDebit:35000, totalCredit:35000,
    lines:[
      { id:'l-004-1', accountNodeId:'ac-112', accountCode:'1.1.2', accountNameAr:'حسابات القبض',    accountNameEn:'Accounts Receivable', debit:35000, credit:0,     notes:'شركة المدار للتطوير' },
      { id:'l-004-2', accountNodeId:'ac-42',  accountCode:'4.2',   accountNameAr:'إيرادات الخدمات', accountNameEn:'Service Revenue',     debit:0,     credit:35000, notes:'' },
    ]
  },
  {
    id:'je-005', entryNumber:'QD-2026-005', date:'2026-02-07',
    descriptionAr:'دفع إيجار مكتب فبراير 2026',
    descriptionEn:'Office Rent – February 2026', source:'إيجار',
    createdByName:'سارة محمد', createdAt:'2026-02-07T10:00:00',
    totalDebit:12000, totalCredit:12000,
    lines:[
      { id:'l-005-1', accountNodeId:'ac-52',  accountCode:'5.2',   accountNameAr:'الإيجار',          accountNameEn:'Rent',                debit:12000, credit:0,     notes:'فبراير 2026' },
      { id:'l-005-2', accountNodeId:'ac-111', accountCode:'1.1.1', accountNameAr:'النقد وما في حكمه',accountNameEn:'Cash & Equivalents',  debit:0,     credit:12000, notes:'' },
    ]
  },
  {
    id:'je-006', entryNumber:'QD-2026-006', date:'2026-02-10',
    descriptionAr:'تحصيل مستحقات من شركة النور التجارية',
    descriptionEn:'Collection – Al-Nour Trading', source:'تحصيل',
    createdByName:'أحمد خالد', createdAt:'2026-02-10T09:00:00',
    totalDebit:55000, totalCredit:55000,
    lines:[
      { id:'l-006-1', accountNodeId:'ac-111', accountCode:'1.1.1', accountNameAr:'النقد وما في حكمه',accountNameEn:'Cash & Equivalents',  debit:55000, credit:0,     notes:'' },
      { id:'l-006-2', accountNodeId:'ac-112', accountCode:'1.1.2', accountNameAr:'حسابات القبض',    accountNameEn:'Accounts Receivable', debit:0,     credit:55000, notes:'شركة النور التجارية' },
    ]
  },
  {
    id:'je-007', entryNumber:'QD-2026-007', date:'2026-02-28',
    descriptionAr:'دفع رواتب موظفي فبراير 2026',
    descriptionEn:'Staff Salaries – February 2026', source:'رواتب',
    createdByName:'سارة محمد', createdAt:'2026-02-28T14:00:00',
    totalDebit:35000, totalCredit:35000,
    lines:[
      { id:'l-007-1', accountNodeId:'ac-51',  accountCode:'5.1',   accountNameAr:'الرواتب والأجور',  accountNameEn:'Salaries',            debit:35000, credit:0,     notes:'فبراير 2026' },
      { id:'l-007-2', accountNodeId:'ac-111', accountCode:'1.1.1', accountNameAr:'النقد وما في حكمه',accountNameEn:'Cash & Equivalents',  debit:0,     credit:35000, notes:'' },
    ]
  },
  {
    id:'je-008', entryNumber:'QD-2026-008', date:'2026-03-05',
    descriptionAr:'شراء بضاعة من المورد الدولي للتجارة',
    descriptionEn:'Inventory Purchase – International Trading', source:'مشتريات',
    createdByName:'أحمد خالد', createdAt:'2026-03-05T10:45:00',
    totalDebit:60000, totalCredit:60000,
    lines:[
      { id:'l-008-1', accountNodeId:'ac-113', accountCode:'1.1.3', accountNameAr:'المخزون',          accountNameEn:'Inventory',           debit:60000, credit:0,     notes:'بضاعة متنوعة – فاتورة 445' },
      { id:'l-008-2', accountNodeId:'ac-211', accountCode:'2.1.1', accountNameAr:'حسابات الدفع',     accountNameEn:'Accounts Payable',    debit:0,     credit:60000, notes:'المورد الدولي للتجارة' },
    ]
  },
  {
    id:'je-009', entryNumber:'QD-2026-009', date:'2026-03-07',
    descriptionAr:'دفع إيجار مكتب مارس 2026',
    descriptionEn:'Office Rent – March 2026', source:'إيجار',
    createdByName:'سارة محمد', createdAt:'2026-03-07T10:00:00',
    totalDebit:12000, totalCredit:12000,
    lines:[
      { id:'l-009-1', accountNodeId:'ac-52',  accountCode:'5.2',   accountNameAr:'الإيجار',          accountNameEn:'Rent',                debit:12000, credit:0,     notes:'مارس 2026' },
      { id:'l-009-2', accountNodeId:'ac-111', accountCode:'1.1.1', accountNameAr:'النقد وما في حكمه',accountNameEn:'Cash & Equivalents',  debit:0,     credit:12000, notes:'' },
    ]
  },
  {
    id:'je-010', entryNumber:'QD-2026-010', date:'2026-03-31',
    descriptionAr:'دفع رواتب موظفي مارس 2026',
    descriptionEn:'Staff Salaries – March 2026', source:'رواتب',
    createdByName:'سارة محمد', createdAt:'2026-03-31T14:00:00',
    totalDebit:35000, totalCredit:35000,
    lines:[
      { id:'l-010-1', accountNodeId:'ac-51',  accountCode:'5.1',   accountNameAr:'الرواتب والأجور',  accountNameEn:'Salaries',            debit:35000, credit:0,     notes:'مارس 2026' },
      { id:'l-010-2', accountNodeId:'ac-111', accountCode:'1.1.1', accountNameAr:'النقد وما في حكمه',accountNameEn:'Cash & Equivalents',  debit:0,     credit:35000, notes:'' },
    ]
  },
  {
    id:'je-011', entryNumber:'QD-2026-011', date:'2026-04-02',
    descriptionAr:'مبيعات بضاعة لشركة الأمل للاستيراد',
    descriptionEn:'Sales – Al-Amal Import Co.', source:'مبيعات',
    createdByName:'أحمد خالد', createdAt:'2026-04-02T09:30:00',
    totalDebit:85000, totalCredit:85000,
    lines:[
      { id:'l-011-1', accountNodeId:'ac-112', accountCode:'1.1.2', accountNameAr:'حسابات القبض',    accountNameEn:'Accounts Receivable', debit:85000, credit:0,     notes:'شركة الأمل للاستيراد' },
      { id:'l-011-2', accountNodeId:'ac-41',  accountCode:'4.1',   accountNameAr:'إيرادات المبيعات', accountNameEn:'Sales Revenue',       debit:0,     credit:85000, notes:'' },
    ]
  },
  {
    id:'je-012', entryNumber:'QD-2026-012', date:'2026-04-07',
    descriptionAr:'دفع إيجار مكتب أبريل 2026',
    descriptionEn:'Office Rent – April 2026', source:'إيجار',
    createdByName:'سارة محمد', createdAt:'2026-04-07T10:00:00',
    totalDebit:12000, totalCredit:12000,
    lines:[
      { id:'l-012-1', accountNodeId:'ac-52',  accountCode:'5.2',   accountNameAr:'الإيجار',          accountNameEn:'Rent',                debit:12000, credit:0,     notes:'أبريل 2026' },
      { id:'l-012-2', accountNodeId:'ac-111', accountCode:'1.1.1', accountNameAr:'النقد وما في حكمه',accountNameEn:'Cash & Equivalents',  debit:0,     credit:12000, notes:'' },
    ]
  },
  {
    id:'je-013', entryNumber:'QD-2026-013', date:'2026-04-10',
    descriptionAr:'سداد كامل مستحقات المورد الدولي',
    descriptionEn:'Full Payment – International Trading', source:'مدفوعات',
    createdByName:'سارة محمد', createdAt:'2026-04-10T11:00:00',
    totalDebit:65000, totalCredit:65000,
    lines:[
      { id:'l-013-1', accountNodeId:'ac-211', accountCode:'2.1.1', accountNameAr:'حسابات الدفع',     accountNameEn:'Accounts Payable',    debit:65000, credit:0,     notes:'سداد رصيد افتتاحي المورد الدولي' },
      { id:'l-013-2', accountNodeId:'ac-111', accountCode:'1.1.1', accountNameAr:'النقد وما في حكمه',accountNameEn:'Cash & Equivalents',  debit:0,     credit:65000, notes:'' },
    ]
  },
  {
    id:'je-014', entryNumber:'QD-2026-014', date:'2026-04-15',
    descriptionAr:'فاتورة كهرباء وماء الربع الأول 2026',
    descriptionEn:'Utilities Q1 2026', source:'مرافق',
    createdByName:'سارة محمد', createdAt:'2026-04-15T09:00:00',
    totalDebit:3500, totalCredit:3500,
    lines:[
      { id:'l-014-1', accountNodeId:'ac-53',  accountCode:'5.3',   accountNameAr:'الكهرباء والماء',  accountNameEn:'Utilities',           debit:3500,  credit:0,     notes:'يناير – مارس 2026' },
      { id:'l-014-2', accountNodeId:'ac-111', accountCode:'1.1.1', accountNameAr:'النقد وما في حكمه',accountNameEn:'Cash & Equivalents',  debit:0,     credit:3500,  notes:'' },
    ]
  },
  {
    id:'je-015', entryNumber:'QD-2026-015', date:'2026-04-30',
    descriptionAr:'دفع رواتب موظفي أبريل 2026',
    descriptionEn:'Staff Salaries – April 2026', source:'رواتب',
    createdByName:'سارة محمد', createdAt:'2026-04-30T14:00:00',
    totalDebit:35000, totalCredit:35000,
    lines:[
      { id:'l-015-1', accountNodeId:'ac-51',  accountCode:'5.1',   accountNameAr:'الرواتب والأجور',  accountNameEn:'Salaries',            debit:35000, credit:0,     notes:'أبريل 2026' },
      { id:'l-015-2', accountNodeId:'ac-111', accountCode:'1.1.1', accountNameAr:'النقد وما في حكمه',accountNameEn:'Cash & Equivalents',  debit:0,     credit:35000, notes:'' },
    ]
  },
  {
    id:'je-016', entryNumber:'QD-2026-016', date:'2026-05-05',
    descriptionAr:'تحصيل مستحقات من شركة المدار للتطوير',
    descriptionEn:'Collection – Al-Madar Co.', source:'تحصيل',
    createdByName:'أحمد خالد', createdAt:'2026-05-05T10:00:00',
    totalDebit:35000, totalCredit:35000,
    lines:[
      { id:'l-016-1', accountNodeId:'ac-111', accountCode:'1.1.1', accountNameAr:'النقد وما في حكمه',accountNameEn:'Cash & Equivalents',  debit:35000, credit:0,     notes:'' },
      { id:'l-016-2', accountNodeId:'ac-112', accountCode:'1.1.2', accountNameAr:'حسابات القبض',    accountNameEn:'Accounts Receivable', debit:0,     credit:35000, notes:'شركة المدار للتطوير' },
    ]
  },
  {
    id:'je-017', entryNumber:'QD-2026-017', date:'2026-05-07',
    descriptionAr:'دفع إيجار مكتب مايو 2026',
    descriptionEn:'Office Rent – May 2026', source:'إيجار',
    createdByName:'سارة محمد', createdAt:'2026-05-07T10:00:00',
    totalDebit:12000, totalCredit:12000,
    lines:[
      { id:'l-017-1', accountNodeId:'ac-52',  accountCode:'5.2',   accountNameAr:'الإيجار',          accountNameEn:'Rent',                debit:12000, credit:0,     notes:'مايو 2026' },
      { id:'l-017-2', accountNodeId:'ac-111', accountCode:'1.1.1', accountNameAr:'النقد وما في حكمه',accountNameEn:'Cash & Equivalents',  debit:0,     credit:12000, notes:'' },
    ]
  },
  {
    id:'je-018', entryNumber:'QD-2026-018', date:'2026-05-12',
    descriptionAr:'خدمات تقنية مقدمة لشركة الخليج للتجارة',
    descriptionEn:'Tech Services – Al-Khaleej Trading', source:'خدمات',
    createdByName:'أحمد خالد', createdAt:'2026-05-12T11:00:00',
    totalDebit:45000, totalCredit:45000,
    lines:[
      { id:'l-018-1', accountNodeId:'ac-112', accountCode:'1.1.2', accountNameAr:'حسابات القبض',    accountNameEn:'Accounts Receivable', debit:45000, credit:0,     notes:'شركة الخليج للتجارة' },
      { id:'l-018-2', accountNodeId:'ac-42',  accountCode:'4.2',   accountNameAr:'إيرادات الخدمات', accountNameEn:'Service Revenue',     debit:0,     credit:45000, notes:'' },
    ]
  },
  {
    id:'je-019', entryNumber:'QD-2026-019', date:'2026-05-31',
    descriptionAr:'دفع رواتب موظفي مايو 2026',
    descriptionEn:'Staff Salaries – May 2026', source:'رواتب',
    createdByName:'سارة محمد', createdAt:'2026-05-31T14:00:00',
    totalDebit:35000, totalCredit:35000,
    lines:[
      { id:'l-019-1', accountNodeId:'ac-51',  accountCode:'5.1',   accountNameAr:'الرواتب والأجور',  accountNameEn:'Salaries',            debit:35000, credit:0,     notes:'مايو 2026' },
      { id:'l-019-2', accountNodeId:'ac-111', accountCode:'1.1.1', accountNameAr:'النقد وما في حكمه',accountNameEn:'Cash & Equivalents',  debit:0,     credit:35000, notes:'' },
    ]
  },
  {
    id:'je-020', entryNumber:'QD-2026-020', date:'2026-06-01',
    descriptionAr:'مصروفات إدارية ومكتبية متنوعة',
    descriptionEn:'Miscellaneous Admin Expenses', source:'مصروفات',
    createdByName:'سارة محمد', createdAt:'2026-06-01T09:30:00',
    totalDebit:8500, totalCredit:8500,
    lines:[
      { id:'l-020-1', accountNodeId:'ac-54',  accountCode:'5.4',   accountNameAr:'مصروفات إدارية',  accountNameEn:'Admin Expenses',      debit:8500,  credit:0,     notes:'قرطاسية ومستلزمات مكتبية' },
      { id:'l-020-2', accountNodeId:'ac-111', accountCode:'1.1.1', accountNameAr:'النقد وما في حكمه',accountNameEn:'Cash & Equivalents',  debit:0,     credit:8500,  notes:'' },
    ]
  },
  {
    id:'je-021', entryNumber:'QD-2026-021', date:'2026-06-10',
    descriptionAr:'مبيعات بضاعة لشركة البدر للمقاولات',
    descriptionEn:'Sales – Al-Badr Contracting', source:'مبيعات',
    createdByName:'أحمد خالد', createdAt:'2026-06-10T10:15:00',
    totalDebit:110000, totalCredit:110000,
    lines:[
      { id:'l-021-1', accountNodeId:'ac-112', accountCode:'1.1.2', accountNameAr:'حسابات القبض',    accountNameEn:'Accounts Receivable', debit:110000, credit:0,      notes:'شركة البدر للمقاولات' },
      { id:'l-021-2', accountNodeId:'ac-41',  accountCode:'4.1',   accountNameAr:'إيرادات المبيعات', accountNameEn:'Sales Revenue',       debit:0,      credit:110000, notes:'' },
    ]
  },
  {
    id:'je-022', entryNumber:'QD-2026-022', date:'2026-06-20',
    descriptionAr:'تحصيل دفعة من شركة الأمل للاستيراد',
    descriptionEn:'Partial Collection – Al-Amal Import', source:'تحصيل',
    createdByName:'أحمد خالد', createdAt:'2026-06-20T09:00:00',
    totalDebit:85000, totalCredit:85000,
    lines:[
      { id:'l-022-1', accountNodeId:'ac-111', accountCode:'1.1.1', accountNameAr:'النقد وما في حكمه',accountNameEn:'Cash & Equivalents',  debit:85000, credit:0,     notes:'' },
      { id:'l-022-2', accountNodeId:'ac-112', accountCode:'1.1.2', accountNameAr:'حسابات القبض',    accountNameEn:'Accounts Receivable', debit:0,     credit:85000, notes:'شركة الأمل للاستيراد' },
    ]
  },
  {
    id:'je-023', entryNumber:'QD-2026-023', date:'2026-06-30',
    descriptionAr:'دفع رواتب موظفي يونيو 2026',
    descriptionEn:'Staff Salaries – June 2026', source:'رواتب',
    createdByName:'سارة محمد', createdAt:'2026-06-30T14:00:00',
    totalDebit:35000, totalCredit:35000,
    lines:[
      { id:'l-023-1', accountNodeId:'ac-51',  accountCode:'5.1',   accountNameAr:'الرواتب والأجور',  accountNameEn:'Salaries',            debit:35000, credit:0,     notes:'يونيو 2026' },
      { id:'l-023-2', accountNodeId:'ac-111', accountCode:'1.1.1', accountNameAr:'النقد وما في حكمه',accountNameEn:'Cash & Equivalents',  debit:0,     credit:35000, notes:'' },
    ]
  },
  {
    id:'je-024', entryNumber:'QD-2026-024', date:'2026-07-05',
    descriptionAr:'شراء معدات مكتبية جديدة',
    descriptionEn:'Purchase of Office Equipment', source:'أصول ثابتة',
    createdByName:'سارة محمد', createdAt:'2026-07-05T11:30:00',
    totalDebit:15000, totalCredit:15000,
    lines:[
      { id:'l-024-1', accountNodeId:'ac-122', accountCode:'1.2.2', accountNameAr:'الأثاث والمعدات',  accountNameEn:'Furniture & Equipment', debit:15000, credit:0,     notes:'أجهزة حاسوب ومعدات مكتبية' },
      { id:'l-024-2', accountNodeId:'ac-111', accountCode:'1.1.1', accountNameAr:'النقد وما في حكمه',accountNameEn:'Cash & Equivalents',    debit:0,     credit:15000, notes:'' },
    ]
  },
  {
    id:'je-025', entryNumber:'QD-2026-025', date:'2026-07-31',
    descriptionAr:'دفع رواتب موظفي يوليو 2026',
    descriptionEn:'Staff Salaries – July 2026', source:'رواتب',
    createdByName:'سارة محمد', createdAt:'2026-07-31T14:00:00',
    totalDebit:35000, totalCredit:35000,
    lines:[
      { id:'l-025-1', accountNodeId:'ac-51',  accountCode:'5.1',   accountNameAr:'الرواتب والأجور',  accountNameEn:'Salaries',            debit:35000, credit:0,     notes:'يوليو 2026' },
      { id:'l-025-2', accountNodeId:'ac-111', accountCode:'1.1.1', accountNameAr:'النقد وما في حكمه',accountNameEn:'Cash & Equivalents',  debit:0,     credit:35000, notes:'' },
    ]
  },
];

// ─────────────────────────────────────────
// Trial Balance (all leaf accounts)
// Debit-normal (Asset/Expense): closing = OB + totalDebit - totalCredit
// Credit-normal (Liability/Equity/Revenue): closing = OB + totalCredit - totalDebit
// ─────────────────────────────────────────
export const TRIAL_BALANCE: TrialBalanceRow[] = [
  { accountId:'ac-111', code:'1.1.1', nameAr:'النقد وما في حكمه',    nameEn:'Cash & Equivalents',   accountType:'Asset',     openingBalance:450000, totalDebit:175000, totalCredit:397000, closingBalance:228000  },
  { accountId:'ac-112', code:'1.1.2', nameAr:'حسابات القبض',          nameEn:'Accounts Receivable',  accountType:'Asset',     openingBalance:85000,  totalDebit:330000, totalCredit:175000, closingBalance:240000  },
  { accountId:'ac-113', code:'1.1.3', nameAr:'المخزون',               nameEn:'Inventory',            accountType:'Asset',     openingBalance:150000, totalDebit:60000,  totalCredit:0,      closingBalance:210000  },
  { accountId:'ac-121', code:'1.2.1', nameAr:'المباني والمنشآت',      nameEn:'Buildings',            accountType:'Asset',     openingBalance:850000, totalDebit:0,      totalCredit:0,      closingBalance:850000  },
  { accountId:'ac-122', code:'1.2.2', nameAr:'الأثاث والمعدات',       nameEn:'Furniture & Equipment',accountType:'Asset',     openingBalance:75000,  totalDebit:15000,  totalCredit:0,      closingBalance:90000   },
  { accountId:'ac-211', code:'2.1.1', nameAr:'حسابات الدفع',          nameEn:'Accounts Payable',     accountType:'Liability', openingBalance:65000,  totalDebit:65000,  totalCredit:60000,  closingBalance:60000   },
  { accountId:'ac-212', code:'2.1.2', nameAr:'قروض قصيرة الأجل',     nameEn:'Short-term Loans',     accountType:'Liability', openingBalance:120000, totalDebit:0,      totalCredit:0,      closingBalance:120000  },
  { accountId:'ac-221', code:'2.2.1', nameAr:'قروض طويلة الأجل',     nameEn:'Long-term Loans',      accountType:'Liability', openingBalance:450000, totalDebit:0,      totalCredit:0,      closingBalance:450000  },
  { accountId:'ac-31',  code:'3.1',   nameAr:'رأس المال',             nameEn:'Capital',              accountType:'Equity',    openingBalance:850000, totalDebit:0,      totalCredit:0,      closingBalance:850000  },
  { accountId:'ac-32',  code:'3.2',   nameAr:'الأرباح المحتجزة',      nameEn:'Retained Earnings',    accountType:'Equity',    openingBalance:125000, totalDebit:0,      totalCredit:0,      closingBalance:125000  },
  { accountId:'ac-41',  code:'4.1',   nameAr:'إيرادات المبيعات',      nameEn:'Sales Revenue',        accountType:'Revenue',   openingBalance:0,      totalDebit:0,      totalCredit:250000, closingBalance:250000  },
  { accountId:'ac-42',  code:'4.2',   nameAr:'إيرادات الخدمات',       nameEn:'Service Revenue',      accountType:'Revenue',   openingBalance:0,      totalDebit:0,      totalCredit:80000,  closingBalance:80000   },
  { accountId:'ac-51',  code:'5.1',   nameAr:'الرواتب والأجور',       nameEn:'Salaries',             accountType:'Expense',   openingBalance:0,      totalDebit:245000, totalCredit:0,      closingBalance:245000  },
  { accountId:'ac-52',  code:'5.2',   nameAr:'الإيجار',               nameEn:'Rent',                 accountType:'Expense',   openingBalance:0,      totalDebit:60000,  totalCredit:0,      closingBalance:60000   },
  { accountId:'ac-53',  code:'5.3',   nameAr:'الكهرباء والماء',       nameEn:'Utilities',            accountType:'Expense',   openingBalance:0,      totalDebit:3500,   totalCredit:0,      closingBalance:3500    },
  { accountId:'ac-54',  code:'5.4',   nameAr:'مصروفات إدارية',        nameEn:'Admin Expenses',       accountType:'Expense',   openingBalance:0,      totalDebit:8500,   totalCredit:0,      closingBalance:8500    },
];
