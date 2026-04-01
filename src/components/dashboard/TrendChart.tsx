import {
    ResponsiveContainer,
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
} from 'recharts';
import Card from '../ui/Card';
import EmptyState from '../ui/EmptyState';
import { TrendingUp } from 'lucide-react';
import type { MonthlyTotal } from '../../types';

interface TrendChartProps {
    data: MonthlyTotal[];
}

export default function TrendChart({ data }: TrendChartProps) {
    if (data.length === 0) {
        return (
            <Card>
                <EmptyState
                    icon={<TrendingUp size={40} />}
                    title="No trend data"
                    description="Add transactions to see monthly trends."
                />
            </Card>
        );
    }

    return (
        <Card>
            <h3 className="mb-4 text-sm font-semibold text-(--color-text-primary)">
                Monthly Trend
            </h3>
            <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                        data={data}
                        margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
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
                        <Line
                            type="monotone"
                            dataKey="income"
                            stroke="var(--color-income)"
                            strokeWidth={2.5}
                            dot={{ r: 4, fill: 'var(--color-income)' }}
                            activeDot={{ r: 6 }}
                            name="Income"
                        />
                        <Line
                            type="monotone"
                            dataKey="expenses"
                            stroke="var(--color-expense)"
                            strokeWidth={2.5}
                            dot={{ r: 4, fill: 'var(--color-expense)' }}
                            activeDot={{ r: 6 }}
                            name="Expenses"
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </Card>
    );
}
