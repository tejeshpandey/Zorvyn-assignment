import {
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
} from 'recharts';
import Card from '../ui/Card';
import EmptyState from '../ui/EmptyState';
import { PieChart as PieIcon } from 'lucide-react';
import type { CategoryTotal } from '../../types';

// Harmonious color palette for categories
const COLORS = [
    '#6366f1', // indigo
    '#f43f5e', // rose
    '#f59e0b', // amber
    '#10b981', // emerald
    '#3b82f6', // blue
    '#8b5cf6', // violet
    '#ec4899', // pink
    '#14b8a6', // teal
];

interface CategoryChartProps {
    data: CategoryTotal[];
}

export default function CategoryChart({ data }: CategoryChartProps) {
    if (data.length === 0) {
        return (
            <Card>
                <EmptyState
                    icon={<PieIcon size={40} />}
                    title="No spending data"
                    description="Add expense transactions to see category breakdown."
                />
            </Card>
        );
    }

    return (
        <Card>
            <h3 className="mb-4 text-sm font-semibold text-(--color-text-primary)">
                Spending by Category
            </h3>
            <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={95}
                            paddingAngle={3}
                            dataKey="total"
                            nameKey="category"
                            stroke="none"
                        >
                            {data.map((_entry, index) => (
                                <Cell
                                    key={`cell-${index}`}
                                    fill={COLORS[index % COLORS.length]}
                                />
                            ))}
                        </Pie>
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
                            layout="vertical"
                            align="right"
                            verticalAlign="middle"
                            wrapperStyle={{ fontSize: '12px' }}
                            formatter={(value: string) => (
                                <span style={{ color: 'var(--color-text-primary)' }}>
                                    {value}
                                </span>
                            )}
                        />
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </Card>
    );
}
