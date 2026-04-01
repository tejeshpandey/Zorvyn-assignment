import { Pencil, Trash2, ArrowUpDown } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { formatCurrency, formatDate } from '../../utils/helpers';
import EmptyState from '../ui/EmptyState';
import type { Transaction, SortField, SortOrder } from '../../types';

interface TransactionTableProps {
    transactions: Transaction[];
    onEdit: (transaction: Transaction) => void;
}

export default function TransactionTable({
    transactions,
    onEdit,
}: TransactionTableProps) {
    const role = useStore((s) => s.role);
    const deleteTransaction = useStore((s) => s.deleteTransaction);

    const handleDelete = (id: string) => {
        if (window.confirm('Delete this transaction?')) {
            deleteTransaction(id);
        }
    };
    const filters = useStore((s) => s.filters);
    const setSort = useStore((s) => s.setSort);

    const handleSort = (field: SortField) => {
        const newOrder: SortOrder =
            filters.sortField === field && filters.sortOrder === 'asc' ? 'desc' : 'asc';
        setSort(field, newOrder);
    };

    const sortIcon = (field: SortField) => {
        if (filters.sortField !== field) return <ArrowUpDown size={12} className="opacity-30" />;
        return (
            <ArrowUpDown
                size={12}
                className={`text-(--color-accent) ${filters.sortOrder === 'desc' ? 'rotate-180' : ''} transition-transform`}
            />
        );
    };

    if (transactions.length === 0) {
        return (
            <EmptyState
                title="No transactions found"
                description="Try adjusting your search or filters, or add a new transaction."
            />
        );
    }

    return (
        <div className="overflow-x-auto rounded-2xl border border-(--color-border) bg-(--color-surface)">
            <table className="w-full min-w-[600px] text-sm">
                <thead>
                    <tr className="border-b border-(--color-border) text-left">
                        <th className="px-4 py-3 font-medium text-(--color-text-secondary)">
                            <button
                                onClick={() => handleSort('date')}
                                className="flex items-center gap-1"
                            >
                                Date {sortIcon('date')}
                            </button>
                        </th>
                        <th className="px-4 py-3 font-medium text-(--color-text-secondary)">
                            Description
                        </th>
                        <th className="px-4 py-3 font-medium text-(--color-text-secondary)">
                            Category
                        </th>
                        <th className="px-4 py-3 font-medium text-(--color-text-secondary)">
                            Type
                        </th>
                        <th className="px-4 py-3 font-medium text-(--color-text-secondary)">
                            <button
                                onClick={() => handleSort('amount')}
                                className="flex items-center gap-1"
                            >
                                Amount {sortIcon('amount')}
                            </button>
                        </th>
                        {role === 'admin' && (
                            <th className="px-4 py-3 font-medium text-(--color-text-secondary)">
                                Actions
                            </th>
                        )}
                    </tr>
                </thead>
                <tbody>
                    {transactions.map((t) => (
                        <tr
                            key={t.id}
                            className="row-hover border-b border-(--color-border) last:border-b-0"
                        >
                            <td className="whitespace-nowrap px-4 py-3 text-(--color-text-primary)">
                                {formatDate(t.date)}
                            </td>
                            <td className="px-4 py-3 text-(--color-text-primary)">
                                {t.description}
                            </td>
                            <td className="px-4 py-3">
                                <span className="rounded-full bg-(--color-surface-alt) px-2.5 py-0.5 text-xs font-medium text-(--color-text-secondary)">
                                    {t.category}
                                </span>
                            </td>
                            <td className="px-4 py-3">
                                <span
                                    className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${t.type === 'income'
                                        ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300'
                                        : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300'
                                        }`}
                                >
                                    {t.type === 'income' ? 'Income' : 'Expense'}
                                </span>
                            </td>
                            <td
                                className={`whitespace-nowrap px-4 py-3 font-semibold ${t.type === 'income'
                                    ? 'text-(--color-income)'
                                    : 'text-(--color-expense)'
                                    }`}
                            >
                                {t.type === 'income' ? '+' : '-'}
                                {formatCurrency(t.amount)}
                            </td>
                            {role === 'admin' && (
                                <td className="px-4 py-3">
                                    <div className="flex items-center gap-1">
                                        <button
                                            onClick={() => onEdit(t)}
                                            className="btn-hover focus-ring rounded-lg p-1.5 text-(--color-text-secondary) hover:text-(--color-accent)"
                                            aria-label="Edit transaction"
                                        >
                                            <Pencil size={14} />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(t.id)}
                                            className="btn-hover focus-ring rounded-lg p-1.5 text-(--color-text-secondary) hover:text-(--color-expense)"
                                            aria-label="Delete transaction"
                                        >
                                            <Trash2 size={14} />
                                        </button>
                                    </div>
                                </td>
                            )}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
