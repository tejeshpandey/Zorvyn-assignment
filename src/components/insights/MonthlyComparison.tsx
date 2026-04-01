import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
} from 'recharts';
import Card from '../ui/Card';
import EmptyState from '../ui/EmptyState';
import { BarChart3 } from 'lucide-react';
import type { MonthlyTotal } from '../../types';

interface MonthlyComparisonProps {
    data: MonthlyTotal[];
}

export default function MonthlyComparison({ data }: MonthlyComparisonProps) {
    if (data.length === 0) {
        return (
            <Card>
                <EmptyState
                    icon={<BarChart3 size={40} />}
                    title="No monthly data"
                    description="Add transactions to see monthly comparisons."
                />
            </Card>
        );
    }

    return (
        <Card>
            <h3 className="mb-4 text-sm font-semibold text-(--color-text-primary)">
                Monthly Comparison
            </h3>
            <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                        data={data}
                        margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
                        barCategoryGap="20%"
                    >
                        <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="var(--color-border)"
                            vertical={false}
                        />
                        <XAxis
                            dataKey="month"
                            tick={{ fontSize: 12, fill: 'var(--color-text-secondary)' }}
                            axisLine={false}
                            tickLine={false}
                        />
                        <YAxis
                            tick={{ fontSize: 12, fill: 'var(--color-text-secondary)' }}
                            axisLine={false}
                            tickLine={false}
                            tickFormatter={(v: number) => `$${v}`}
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: 'var(--color-surface)',
                                border: '1px solid var(--color-border)',
                                borderRadius: '12px',
                                fontSize: '13px',
                            }}
                            formatter={(value) => [`$${Number(value).toFixed(2)}`]}
                        />
                        <Legend
                            wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }}
                        />
                        <Bar
                            dataKey="income"
                            fill="var(--color-income)"
                            radius={[6, 6, 0, 0]}
                            name="Income"
                        />
                        <Bar
                            dataKey="expenses"
                            fill="var(--color-expense)"
                            radius={[6, 6, 0, 0]}
                            name="Expenses"
                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </Card>
    );
}
