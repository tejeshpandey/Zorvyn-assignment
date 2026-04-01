import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { modalOverlay, modalContent } from '../../utils/animations';
import { useStore } from '../../store/useStore';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../../types';
import type { Transaction, TransactionType, Category } from '../../types';

interface TransactionModalProps {
    isOpen: boolean;
    onClose: () => void;
    /** Pass a transaction to edit, or null for add mode */
    editingTransaction: Transaction | null;
}

interface FormData {
    date: string;
    description: string;
    amount: string;
    type: TransactionType;
    category: Category;
}

interface FormErrors {
    date?: string;
    description?: string;
    amount?: string;
}

const getDefaultForm = (): FormData => ({
    date: new Date().toISOString().split('T')[0],
    description: '',
    amount: '',
    type: 'expense',
    category: 'Food',
});

export default function TransactionModal({
    isOpen,
    onClose,
    editingTransaction,
}: TransactionModalProps) {
    const addTransaction = useStore((s) => s.addTransaction);
    const editTransaction = useStore((s) => s.editTransaction);

    const [form, setForm] = useState<FormData>(getDefaultForm());
    const [errors, setErrors] = useState<FormErrors>({});

    // Populate form when editing
    useEffect(() => {
        if (editingTransaction) {
            setForm({
                date: editingTransaction.date,
                description: editingTransaction.description,
                amount: editingTransaction.amount.toString(),
                type: editingTransaction.type,
                category: editingTransaction.category,
            });
        } else {
            setForm(getDefaultForm());
        }
        setErrors({});
    }, [editingTransaction, isOpen]);

    // Lock body scroll when modal is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => { document.body.style.overflow = ''; };
    }, [isOpen]);

    const availableCategories =
        form.type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

    // Reset category if it's not valid for the current type
    useEffect(() => {
        if (!availableCategories.includes(form.category)) {
            setForm((prev) => ({ ...prev, category: availableCategories[0] }));
        }
    }, [form.type, availableCategories, form.category]);

    const validate = (): boolean => {
        const newErrors: FormErrors = {};

        if (!form.date) newErrors.date = 'Date is required';
        if (!form.description.trim()) newErrors.description = 'Description is required';
        if (!form.amount || isNaN(Number(form.amount)) || Number(form.amount) <= 0) {
            newErrors.amount = 'Enter a valid positive amount';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!validate()) return;

        const transactionData = {
            date: form.date,
            description: form.description.trim(),
            amount: parseFloat(Number(form.amount).toFixed(2)),
            type: form.type,
            category: form.category,
        };

        if (editingTransaction) {
            editTransaction(editingTransaction.id, transactionData);
        } else {
            addTransaction(transactionData);
        }

        onClose();
    };

    const inputClass = (hasError: boolean) =>
        `w-full rounded-xl border bg-(--color-surface) px-3 py-2 text-sm text-(--color-text-primary) focus-ring focus:outline-none transition-colors ${hasError
            ? 'border-(--color-expense)'
            : 'border-(--color-border) focus:border-(--color-accent)'
        }`;

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    {/* Backdrop */}
                    <motion.div
                        variants={modalOverlay}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="absolute inset-0 bg-black/40"
                        onClick={onClose}
                    />

                    {/* Modal */}
                    <motion.div
                        variants={modalContent}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="relative w-full max-w-md rounded-2xl border border-(--color-border) bg-(--color-surface) p-6 shadow-xl"
                    >
                        {/* Header */}
                        <div className="mb-5 flex items-center justify-between">
                            <h2 className="text-lg font-semibold text-(--color-text-primary)">
                                {editingTransaction ? 'Edit Transaction' : 'Add Transaction'}
                            </h2>
                            <button
                                onClick={onClose}
                                className="rounded-lg p-1 text-(--color-text-secondary) transition-colors hover:bg-(--color-surface-alt)"
                                aria-label="Close"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        {/* Form */}
                        <form onSubmit={handleSubmit} className="space-y-4">
                            {/* Type toggle */}
                            <div>
                                <label className="mb-1.5 block text-xs font-medium text-(--color-text-secondary)">
                                    Type
                                </label>
                                <div className="flex gap-2">
                                    {(['expense', 'income'] as TransactionType[]).map((t) => (
                                        <button
                                            key={t}
                                            type="button"
                                            onClick={() => setForm((prev) => ({ ...prev, type: t }))}
                                            className={`flex-1 rounded-xl py-2 text-sm font-medium transition-colors ${form.type === t
                                                ? t === 'income'
                                                    ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300'
                                                    : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300'
                                                : 'bg-(--color-surface-alt) text-(--color-text-secondary)'
                                                }`}
                                        >
                                            {t === 'income' ? 'Income' : 'Expense'}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Description */}
                            <div>
                                <label className="mb-1.5 block text-xs font-medium text-(--color-text-secondary)">
                                    Description
                                </label>
                                <input
                                    type="text"
                                    value={form.description}
                                    onChange={(e) =>
                                        setForm((prev) => ({ ...prev, description: e.target.value }))
                                    }
                                    placeholder="e.g. Grocery shopping"
                                    className={inputClass(!!errors.description)}
                                />
                                {errors.description && (
                                    <p className="mt-1 text-xs text-(--color-expense)">{errors.description}</p>
                                )}
                            </div>

                            {/* Amount + Date row */}
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="mb-1.5 block text-xs font-medium text-(--color-text-secondary)">
                                        Amount ($)
                                    </label>
                                    <input
                                        type="number"
                                        step="0.01"
                                        min="0"
                                        value={form.amount}
                                        onChange={(e) =>
                                            setForm((prev) => ({ ...prev, amount: e.target.value }))
                                        }
                                        placeholder="0.00"
                                        className={inputClass(!!errors.amount)}
                                    />
                                    {errors.amount && (
                                        <p className="mt-1 text-xs text-(--color-expense)">{errors.amount}</p>
                                    )}
                                </div>
                                <div>
                                    <label className="mb-1.5 block text-xs font-medium text-(--color-text-secondary)">
                                        Date
                                    </label>
                                    <input
                                        type="date"
                                        value={form.date}
                                        onChange={(e) =>
                                            setForm((prev) => ({ ...prev, date: e.target.value }))
                                        }
                                        className={inputClass(!!errors.date)}
                                    />
                                    {errors.date && (
                                        <p className="mt-1 text-xs text-(--color-expense)">{errors.date}</p>
                                    )}
                                </div>
                            </div>

                            {/* Category */}
                            <div>
                                <label className="mb-1.5 block text-xs font-medium text-(--color-text-secondary)">
                                    Category
                                </label>
                                <select
                                    value={form.category}
                                    onChange={(e) =>
                                        setForm((prev) => ({
                                            ...prev,
                                            category: e.target.value as Category,
                                        }))
                                    }
                                    className={inputClass(false)}
                                >
                                    {availableCategories.map((cat) => (
                                        <option key={cat} value={cat}>
                                            {cat}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Submit */}
                            <div className="flex justify-end gap-2 pt-2">
                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="btn-hover rounded-xl border border-(--color-border) px-4 py-2 text-sm font-medium text-(--color-text-secondary)"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="btn-hover focus-ring rounded-xl bg-(--color-accent) px-4 py-2 text-sm font-medium text-white"
                                >
                                    {editingTransaction ? 'Save Changes' : 'Add Transaction'}
                                </button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
