import {
    Crown,
    TrendingDown,
    Wallet,
} from 'lucide-react';
import InsightCard from '../components/insights/InsightCard';
import MonthlyComparison from '../components/insights/MonthlyComparison';
import ObservationsList from '../components/insights/ObservationsList';
import { PageTransition, StaggerList, StaggerItem } from '../components/ui/AnimatedWrappers';
import {
    useHighestSpendingCategory,
    useMonthlyTotals,
    useObservations,
    useTotalExpenses,
    useBalance,
} from '../store/selectors';
import { formatCurrency } from '../utils/helpers';

export default function InsightsPage() {
    const topCategory = useHighestSpendingCategory();
    const monthlyData = useMonthlyTotals();
    const observations = useObservations();
    const totalExpenses = useTotalExpenses();
    const balance = useBalance();

    // Compute month-over-month change
    let monthlyChange = '';
    let monthlyChangeColor = 'text-(--color-text-secondary)';
    if (monthlyData.length >= 2) {
        const curr = monthlyData[monthlyData.length - 1];
        const prev = monthlyData[monthlyData.length - 2];
        const diff = curr.expenses - prev.expenses;
        const pct = prev.expenses > 0 ? (diff / prev.expenses) * 100 : 0;

        if (diff > 0) {
            monthlyChange = `+${pct.toFixed(1)}% vs ${prev.month}`;
            monthlyChangeColor = 'text-(--color-expense)';
        } else if (diff < 0) {
            monthlyChange = `${pct.toFixed(1)}% vs ${prev.month}`;
            monthlyChangeColor = 'text-(--color-income)';
        } else {
            monthlyChange = `No change vs ${prev.month}`;
        }
    }

    return (
        <PageTransition className="space-y-6">
            {/* Insight Cards Row */}
            <StaggerList className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {/* Highest Spending Category */}
                <StaggerItem>
                    <InsightCard
                        icon={<Crown size={20} />}
                        label="Top Spending Category"
                        value={topCategory ? topCategory.category : '—'}
                        description={
                            topCategory
                                ? `${formatCurrency(topCategory.total)} spent in this category`
                                : 'No expense data available'
                        }
                        colorClass="text-(--color-warning)"
                    />
                </StaggerItem>

                {/* Total Expenses */}
                <StaggerItem>
                    <InsightCard
                        icon={<TrendingDown size={20} />}
                        label="Total Expenses"
                        value={formatCurrency(totalExpenses)}
                        description={monthlyChange || 'Not enough data for comparison'}
                        colorClass="text-(--color-expense)"
                    />
                </StaggerItem>

                {/* Net Balance */}
                <StaggerItem>
                    <InsightCard
                        icon={<Wallet size={20} />}
                        label="Net Balance"
                        value={formatCurrency(balance)}
                        description={
                            balance >= 0
                                ? 'You are in a positive financial position'
                                : 'Your expenses exceed your income'
                        }
                        colorClass={balance >= 0 ? 'text-(--color-income)' : 'text-(--color-expense)'}
                    />
                </StaggerItem>
            </StaggerList>

            {/* Monthly Comparison Chart + Observations */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <MonthlyComparison data={monthlyData} />
                <ObservationsList observations={observations} />
            </div>

            {/* Monthly Change Callout */}
            {monthlyChange && (
                <div className="rounded-2xl border border-(--color-border) bg-(--color-surface) p-4">
                    <p className="text-sm text-(--color-text-secondary)">
                        📊 Monthly spending trend:{' '}
                        <span className={`font-semibold ${monthlyChangeColor}`}>
                            {monthlyChange}
                        </span>
                    </p>
                </div>
            )}
        </PageTransition>
    );
}
