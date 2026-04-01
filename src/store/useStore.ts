import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
    Transaction,
    Filters,
    Role,
    Page,
    Category,
    TransactionType,
    SortField,
    SortOrder,
} from '../types';
import { sampleTransactions } from '../data/sampleTransactions';
import { generateId } from '../utils/helpers';

// ===== Store Shape =====

interface AppState {
    // — Transactions —
    transactions: Transaction[];
    addTransaction: (data: Omit<Transaction, 'id'>) => void;
    editTransaction: (id: string, data: Partial<Omit<Transaction, 'id'>>) => void;
    deleteTransaction: (id: string) => void;

    // — Filters —
    filters: Filters;
    setSearch: (search: string) => void;
    setCategoryFilter: (category: Category | 'all') => void;
    setTypeFilter: (type: TransactionType | 'all') => void;
    setSort: (field: SortField, order: SortOrder) => void;
    setFilters: (filters: Partial<Filters>) => void;
    resetFilters: () => void;

    // — Role —
    role: Role;
    setRole: (role: Role) => void;
    toggleRole: () => void;

    // — Navigation —
    activePage: Page;
    setActivePage: (page: Page) => void;
}

// ===== Default Filters =====

const defaultFilters: Filters = {
    search: '',
    category: 'all',
    type: 'all',
    sortField: 'date',
    sortOrder: 'desc',
};

// ===== Store with localStorage persistence =====

export const useStore = create<AppState>()(
    persist(
        (set) => ({
            // ——— Transactions ———
            transactions: sampleTransactions,

            addTransaction: (data) =>
                set((state) => ({
                    transactions: [
                        ...state.transactions,
                        { ...data, id: generateId() },
                    ],
                })),

            editTransaction: (id, data) =>
                set((state) => ({
                    transactions: state.transactions.map((t) =>
                        t.id === id ? { ...t, ...data } : t
                    ),
                })),

            deleteTransaction: (id) =>
                set((state) => ({
                    transactions: state.transactions.filter((t) => t.id !== id),
                })),

            // ——— Filters ———
            filters: defaultFilters,

            setSearch: (search) =>
                set((state) => ({
                    filters: { ...state.filters, search },
                })),

            setCategoryFilter: (category) =>
                set((state) => ({
                    filters: { ...state.filters, category },
                })),

            setTypeFilter: (type) =>
                set((state) => ({
                    filters: { ...state.filters, type },
                })),

            setSort: (field, order) =>
                set((state) => ({
                    filters: { ...state.filters, sortField: field, sortOrder: order },
                })),

            setFilters: (partial) =>
                set((state) => ({
                    filters: { ...state.filters, ...partial },
                })),

            resetFilters: () =>
                set(() => ({
                    filters: defaultFilters,
                })),

            // ——— Role ———
            role: 'admin',

            setRole: (role) =>
                set(() => ({ role })),

            toggleRole: () =>
                set((state) => ({
                    role: state.role === 'admin' ? 'viewer' : 'admin',
                })),

            // ——— Navigation ———
            activePage: 'dashboard',

            setActivePage: (page) =>
                set(() => ({ activePage: page })),
        }),
        {
            name: 'finance-dashboard-storage',
            // Only persist transactions & role (not filters or activePage)
            partialize: (state) => ({
                transactions: state.transactions,
                role: state.role,
            }),
        }
    )
);
