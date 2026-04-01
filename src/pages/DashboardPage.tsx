import { SummaryCards } from '../components/dashboard/SummaryCard';
import TrendChart from '../components/dashboard/TrendChart';
import CategoryChart from '../components/dashboard/CategoryChart';
import { PageTransition } from '../components/ui/AnimatedWrappers';
import {
    useBalance,
    useTotalIncome,
    useTotalExpenses,
    useMonthlyTotals,
    useCategoryTotals,
} from '../store/selectors';

export default function DashboardPage() {
    const balance = useBalance();
    const income = useTotalIncome();
    const expenses = useTotalExpenses();
    const monthlyData = useMonthlyTotals();
    const categoryData = useCategoryTotals();

    return (
        <PageTransition className="space-y-6">
            {/* Summary Cards */}
            <SummaryCards balance={balance} income={income} expenses={expenses} />

            {/* Charts — side by side on large, stacked on small */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <TrendChart data={monthlyData} />
                <CategoryChart data={categoryData} />
            </div>
        </PageTransition>
    );
}
