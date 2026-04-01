import { useState } from 'react';
import TransactionToolbar from '../components/transactions/TransactionToolbar';
import TransactionTable from '../components/transactions/TransactionTable';
import TransactionModal from '../components/transactions/TransactionModal';
import { PageTransition } from '../components/ui/AnimatedWrappers';
import { useFilteredTransactions } from '../store/selectors';
import type { Transaction } from '../types';

export default function TransactionsPage() {
    const filteredTransactions = useFilteredTransactions();
    const [modalOpen, setModalOpen] = useState(false);
    const [editingTransaction, setEditingTransaction] = useState<Transaction | null>(null);

    const handleAdd = () => {
        setEditingTransaction(null);
        setModalOpen(true);
    };

    const handleEdit = (transaction: Transaction) => {
        setEditingTransaction(transaction);
        setModalOpen(true);
    };

    const handleCloseModal = () => {
        setModalOpen(false);
        setEditingTransaction(null);
    };

    return (
        <PageTransition className="space-y-4">
            <TransactionToolbar onAddClick={handleAdd} transactions={filteredTransactions} />
            <TransactionTable
                transactions={filteredTransactions}
                onEdit={handleEdit}
            />
            <TransactionModal
                isOpen={modalOpen}
                onClose={handleCloseModal}
                editingTransaction={editingTransaction}
            />
        </PageTransition>
    );
}
