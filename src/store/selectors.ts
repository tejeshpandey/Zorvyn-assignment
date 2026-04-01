import { useStore } from './useStore';
import { useShallow } from 'zustand/react/shallow';
import {
    getTotalIncome,
    getTotalExpenses,
    getBalance,
    applyFilters,
    getCategoryTotals,
    getMonthlyTotals,
    getHighestSpendingCategory,
    generateObservations,
} from '../utils/helpers';
import type { Transaction, Filters } from '../types';

// ===== Raw state selectors =====

/** Get the full transactions array (stable reference from store) */
export const useTransactions = () =>
    useStore((state) => state.transactions);

/** Get filters object */
export const useFilters = () =>
    useStore((state) => state.filters);

// ===== Derived selectors using useShallow for stable refs =====

/** Total income from all transactions */
export const useTotalIncome = () => {
    const transactions = useTransactions();
    return getTotalIncome(transactions);
};

/** Total expenses from all transactions */
export const useTotalExpenses = () => {
    const transactions = useTransactions();
    return getTotalExpenses(transactions);
};

/** Balance = income - expenses */
export const useBalance = () => {
    const transactions = useTransactions();
    return getBalance(transactions);
};

/**
 * Filtered + sorted transactions.
 * Uses useShallow so the component only re-renders when
 * the transactions array or filters actually change.
 */
export const useFilteredTransactions = (): Transaction[] => {
    const { transactions, filters } = useStore(
        useShallow((state: { transactions: Transaction[]; filters: Filters }) => ({
            transactions: state.transactions,
            filters: state.filters,
        }))
    );
    return applyFilters(transactions, filters);
};

/** Expense totals grouped by category (sorted highest first) */
export const useCategoryTotals = () => {
    const transactions = useTransactions();
    return getCategoryTotals(transactions);
};

/** Income & expense totals grouped by month (sorted chronologically) */
export const useMonthlyTotals = () => {
    const transactions = useTransactions();
    return getMonthlyTotals(transactions);
};

/** The category with the highest total spend, or null */
export const useHighestSpendingCategory = () => {
    const transactions = useTransactions();
    return getHighestSpendingCategory(transactions);
};

/** Auto-generated text observations about spending patterns */
export const useObservations = (): string[] => {
    const transactions = useTransactions();
    return generateObservations(transactions);
};
