import type {
    Transaction,
    Filters,
    CategoryTotal,
    MonthlyTotal,
    Category,
} from '../types';

// ===== Currency Formatting =====

export function formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2,
    }).format(amount);
}

// ===== Date Formatting =====

export function formatDate(dateString: string): string {
    const date = new Date(dateString + 'T00:00:00');
    return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    }).format(date);
}

/** Returns "Jan 2026" style label from a YYYY-MM-DD string */
export function getMonthLabel(dateString: string): string {
    const date = new Date(dateString + 'T00:00:00');
    return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'short',
    }).format(date);
}

// ===== Derived Data: Totals =====

export function getTotalIncome(transactions: Transaction[]): number {
    return transactions
        .filter((t) => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);
}

export function getTotalExpenses(transactions: Transaction[]): number {
    return transactions
        .filter((t) => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);
}

export function getBalance(transactions: Transaction[]): number {
    return getTotalIncome(transactions) - getTotalExpenses(transactions);
}

// ===== Filtering & Sorting =====

export function applyFilters(
    transactions: Transaction[],
    filters: Filters
): Transaction[] {
    let result = [...transactions];

    // Search — match description (case-insensitive)
    if (filters.search.trim()) {
        const query = filters.search.toLowerCase();
        result = result.filter((t) =>
            t.description.toLowerCase().includes(query)
        );
    }

    // Category filter
    if (filters.category !== 'all') {
        result = result.filter((t) => t.category === filters.category);
    }

    // Type filter
    if (filters.type !== 'all') {
        result = result.filter((t) => t.type === filters.type);
    }

    // Sort
    result.sort((a, b) => {
        let cmp = 0;
        if (filters.sortField === 'date') {
            cmp = a.date.localeCompare(b.date);
        } else {
            cmp = a.amount - b.amount;
        }
        return filters.sortOrder === 'asc' ? cmp : -cmp;
    });

    return result;
}

// ===== Chart Helpers =====

/** Aggregate expenses by category */
export function getCategoryTotals(
    transactions: Transaction[]
): CategoryTotal[] {
    const map = new Map<Category, number>();

    transactions
        .filter((t) => t.type === 'expense')
        .forEach((t) => {
            map.set(t.category, (map.get(t.category) ?? 0) + t.amount);
        });

    return Array.from(map.entries())
        .map(([category, total]) => ({ category, total: Math.round(total * 100) / 100 }))
        .sort((a, b) => b.total - a.total);
}

/** Aggregate income & expenses by month (sorted chronologically) */
export function getMonthlyTotals(
    transactions: Transaction[]
): MonthlyTotal[] {
    const map = new Map<string, { income: number; expenses: number }>();

    // Build a sortKey → label mapping so we can sort chronologically
    const sortKeys = new Map<string, string>();

    transactions.forEach((t) => {
        const label = getMonthLabel(t.date);
        const sortKey = t.date.slice(0, 7); // "YYYY-MM"
        sortKeys.set(label, sortKey);

        const entry = map.get(label) ?? { income: 0, expenses: 0 };
        if (t.type === 'income') {
            entry.income += t.amount;
        } else {
            entry.expenses += t.amount;
        }
        map.set(label, entry);
    });

    return Array.from(map.entries())
        .map(([month, data]) => ({
            month,
            income: Math.round(data.income * 100) / 100,
            expenses: Math.round(data.expenses * 100) / 100,
        }))
        .sort((a, b) => {
            const ka = sortKeys.get(a.month) ?? '';
            const kb = sortKeys.get(b.month) ?? '';
            return ka.localeCompare(kb);
        });
}

// ===== Insights Helpers =====

/** Returns the category with the highest total spend */
export function getHighestSpendingCategory(
    transactions: Transaction[]
): CategoryTotal | null {
    const totals = getCategoryTotals(transactions);
    return totals.length > 0 ? totals[0] : null;
}

/** Generates simple text observations from the data */
export function generateObservations(transactions: Transaction[]): string[] {
    const observations: string[] = [];

    if (transactions.length === 0) {
        return ['No transactions to analyze.'];
    }

    // 1. Highest spending category
    const topCategory = getHighestSpendingCategory(transactions);
    if (topCategory) {
        observations.push(
            `Your highest spending category is ${topCategory.category} at ${formatCurrency(topCategory.total)}.`
        );
    }

    // 2. Income vs Expenses ratio
    const income = getTotalIncome(transactions);
    const expenses = getTotalExpenses(transactions);
    const savingsRate = income > 0 ? ((income - expenses) / income) * 100 : 0;

    if (savingsRate > 20) {
        observations.push(
            `Great job! You're saving ${savingsRate.toFixed(1)}% of your income.`
        );
    } else if (savingsRate > 0) {
        observations.push(
            `You're saving ${savingsRate.toFixed(1)}% of your income. Consider cutting discretionary spending.`
        );
    } else {
        observations.push(
            `Warning: Your expenses exceed your income. Review your spending habits.`
        );
    }

    // 3. Monthly trend
    const monthly = getMonthlyTotals(transactions);
    if (monthly.length >= 2) {
        const last = monthly[monthly.length - 1];
        const prev = monthly[monthly.length - 2];
        const diff = last.expenses - prev.expenses;
        if (diff > 0) {
            observations.push(
                `Spending increased by ${formatCurrency(diff)} in ${last.month} compared to ${prev.month}.`
            );
        } else if (diff < 0) {
            observations.push(
                `Spending decreased by ${formatCurrency(Math.abs(diff))} in ${last.month} compared to ${prev.month}.`
            );
        } else {
            observations.push(
                `Spending remained the same in ${last.month} and ${prev.month}.`
            );
        }
    }

    // 4. Transaction count insight
    const expenseCount = transactions.filter((t) => t.type === 'expense').length;
    observations.push(
        `You made ${expenseCount} expense transaction${expenseCount !== 1 ? 's' : ''} across ${getCategoryTotals(transactions).length} categories.`
    );

    return observations;
}

// ===== CSV Export =====

export function exportToCSV(transactions: Transaction[]): void {
    const headers = ['Date', 'Description', 'Amount', 'Type', 'Category'];
    const rows = transactions.map((t) => [
        t.date,
        `"${t.description}"`,
        t.amount.toFixed(2),
        t.type,
        t.category,
    ]);

    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = 'transactions.csv';
    link.click();

    URL.revokeObjectURL(url);
}

// ===== ID Generator =====

export function generateId(): string {
    return crypto.randomUUID();
}
