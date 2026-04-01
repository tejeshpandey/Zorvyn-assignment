// ===== Transaction Types =====

export type TransactionType = 'income' | 'expense';

export type Category =
  | 'Food'
  | 'Transport'
  | 'Shopping'
  | 'Entertainment'
  | 'Bills'
  | 'Salary'
  | 'Freelance'
  | 'Other';

export const CATEGORIES: Category[] = [
  'Food',
  'Transport',
  'Shopping',
  'Entertainment',
  'Bills',
  'Salary',
  'Freelance',
  'Other',
];

export const EXPENSE_CATEGORIES: Category[] = [
  'Food',
  'Transport',
  'Shopping',
  'Entertainment',
  'Bills',
  'Other',
];

export const INCOME_CATEGORIES: Category[] = ['Salary', 'Freelance', 'Other'];

export interface Transaction {
  id: string;
  date: string; // ISO format YYYY-MM-DD
  description: string;
  amount: number; // always positive; type decides sign
  type: TransactionType;
  category: Category;
}

// ===== Role Types =====

export type Role = 'viewer' | 'admin';

// ===== Filter / Sort Types =====

export type SortField = 'date' | 'amount';
export type SortOrder = 'asc' | 'desc';

export interface Filters {
  search: string;
  category: Category | 'all';
  type: TransactionType | 'all';
  sortField: SortField;
  sortOrder: SortOrder;
}

// ===== Navigation =====

export type Page = 'dashboard' | 'transactions' | 'insights';

// ===== Chart Data Shapes =====

export interface CategoryTotal {
  category: Category;
  total: number;
}

export interface MonthlyTotal {
  month: string; // e.g. "Jan 2026"
  income: number;
  expenses: number;
}
