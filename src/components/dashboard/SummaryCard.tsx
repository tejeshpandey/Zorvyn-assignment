import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import { formatCurrency } from '../../utils/helpers';
import { cardHover } from '../../utils/animations';
import type { ReactNode } from 'react';

interface SummaryCardProps {
    label: string;
    value: number;
    icon: ReactNode;
    trend?: 'up' | 'down' | 'neutral';
    colorClass: string;
}

export default function SummaryCard({
    label,
    value,
    icon,
    trend = 'neutral',
    colorClass,
}: SummaryCardProps) {
    return (
        <motion.div
            whileHover={cardHover}
            className="rounded-2xl border border-(--color-border) bg-(--color-surface) p-5 shadow-sm"
        >
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-sm font-medium text-(--color-text-secondary)">
                        {label}
                    </p>
                    <p className={`mt-2 text-2xl font-bold ${colorClass}`}>
                        {formatCurrency(value)}
                    </p>
                </div>
                <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl ${colorClass} bg-(--color-surface-alt)`}
                >
                    {icon}
                </div>
            </div>

            {/* Trend indicator */}
            {trend !== 'neutral' && (
                <div className="mt-3 flex items-center gap-1 text-xs">
                    {trend === 'up' ? (
                        <TrendingUp size={14} className="text-(--color-income)" />
                    ) : (
                        <TrendingDown size={14} className="text-(--color-expense)" />
                    )}
                    <span className="text-(--color-text-secondary)">vs last month</span>
                </div>
            )}
        </motion.div>
    );
}

// ===== Pre-configured cards using store data =====

interface SummaryCardsProps {
    balance: number;
    income: number;
    expenses: number;
}

export function SummaryCards({ balance, income, expenses }: SummaryCardsProps) {
    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <SummaryCard
                label="Total Balance"
                value={balance}
                icon={<Wallet size={20} />}
                colorClass="text-(--color-accent)"
                trend={balance >= 0 ? 'up' : 'down'}
            />
            <SummaryCard
                label="Total Income"
                value={income}
                icon={<TrendingUp size={20} />}
                colorClass="text-(--color-income)"
                trend="up"
            />
            <SummaryCard
                label="Total Expenses"
                value={expenses}
                icon={<TrendingDown size={20} />}
                colorClass="text-(--color-expense)"
                trend="down"
            />
        </div>
    );
}
