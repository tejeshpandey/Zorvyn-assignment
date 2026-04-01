import { Search, SlidersHorizontal, Plus, RotateCcw, Download } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { exportToCSV } from '../../utils/helpers';
import { CATEGORIES } from '../../types';
import type { Transaction, Category, TransactionType, SortField, SortOrder } from '../../types';

interface TransactionToolbarProps {
    onAddClick: () => void;
    transactions: Transaction[];
}

export default function TransactionToolbar({ onAddClick, transactions }: TransactionToolbarProps) {
    const role = useStore((s) => s.role);
    const filters = useStore((s) => s.filters);
    const setSearch = useStore((s) => s.setSearch);
    const setCategoryFilter = useStore((s) => s.setCategoryFilter);
    const setTypeFilter = useStore((s) => s.setTypeFilter);
    const setSort = useStore((s) => s.setSort);
    const resetFilters = useStore((s) => s.resetFilters);

    const hasActiveFilters =
        filters.search !== '' ||
        filters.category !== 'all' ||
        filters.type !== 'all';

    return (
        <div className="space-y-3">
            {/* Row 1: Search + Add button */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                {/* Search */}
                <div className="relative flex-1 sm:max-w-xs">
                    <Search
                        size={16}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-(--color-text-secondary)"
                    />
                    <input
                        type="text"
                        placeholder="Search transactions…"
                        value={filters.search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full rounded-xl border border-(--color-border) bg-(--color-surface) py-2 pl-9 pr-3 text-sm text-(--color-text-primary) placeholder:text-(--color-text-secondary) focus-ring transition-colors focus:border-(--color-accent) focus:outline-none"
                    />
                </div>

                {/* Action buttons */}
                <div className="flex gap-2">
                    <button
                        onClick={() => exportToCSV(transactions)}
                        className="btn-hover focus-ring flex items-center gap-2 rounded-xl border border-(--color-border) px-3 py-2 text-sm font-medium text-(--color-text-secondary)"
                    >
                        <Download size={16} />
                        Export
                    </button>

                    {/* Add button — admin only */}
                    {role === 'admin' && (
                        <button
                            onClick={onAddClick}
                            className="btn-hover focus-ring flex items-center gap-2 rounded-xl bg-(--color-accent) px-4 py-2 text-sm font-medium text-white"
                        >
                            <Plus size={16} />
                            Add Transaction
                        </button>
                    )}
                </div>
            </div>

            {/* Row 2: Filters + Sort */}
            <div className="flex flex-wrap items-center gap-2">
                <SlidersHorizontal size={14} className="text-(--color-text-secondary)" />

                {/* Type filter */}
                <select
                    value={filters.type}
                    onChange={(e) => setTypeFilter(e.target.value as TransactionType | 'all')}
                    className="rounded-lg border border-(--color-border) bg-(--color-surface) px-3 py-1.5 text-xs text-(--color-text-primary) focus-ring focus:outline-none"
                >
                    <option value="all">All Types</option>
                    <option value="income">Income</option>
                    <option value="expense">Expense</option>
                </select>

                {/* Category filter */}
                <select
                    value={filters.category}
                    onChange={(e) => setCategoryFilter(e.target.value as Category | 'all')}
                    className="rounded-lg border border-(--color-border) bg-(--color-surface) px-3 py-1.5 text-xs text-(--color-text-primary) focus-ring focus:outline-none"
                >
                    <option value="all">All Categories</option>
                    {CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                            {cat}
                        </option>
                    ))}
                </select>

                {/* Sort */}
                <select
                    value={`${filters.sortField}-${filters.sortOrder}`}
                    onChange={(e) => {
                        const [field, order] = e.target.value.split('-') as [SortField, SortOrder];
                        setSort(field, order);
                    }}
                    className="rounded-lg border border-(--color-border) bg-(--color-surface) px-3 py-1.5 text-xs text-(--color-text-primary) focus-ring focus:outline-none"
                >
                    <option value="date-desc">Date (Newest)</option>
                    <option value="date-asc">Date (Oldest)</option>
                    <option value="amount-desc">Amount (High → Low)</option>
                    <option value="amount-asc">Amount (Low → High)</option>
                </select>

                {/* Reset */}
                {hasActiveFilters && (
                    <button
                        onClick={resetFilters}
                        className="btn-hover flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs text-(--color-accent)"
                    >
                        <RotateCcw size={12} />
                        Reset
                    </button>
                )}
            </div>
        </div>
    );
}
