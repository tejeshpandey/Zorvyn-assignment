import { motion } from 'framer-motion';
import { cardHover } from '../../utils/animations';
import type { ReactNode } from 'react';

interface InsightCardProps {
    icon: ReactNode;
    label: string;
    value: string;
    description?: string;
    colorClass?: string;
}

export default function InsightCard({
    icon,
    label,
    value,
    description,
    colorClass = 'text-(--color-accent)',
}: InsightCardProps) {
    return (
        <motion.div
            whileHover={cardHover}
            className="rounded-2xl border border-(--color-border) bg-(--color-surface) p-5 shadow-sm"
        >
            {/* Icon badge */}
            <div
                className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-(--color-surface-alt) ${colorClass}`}
            >
                {icon}
            </div>

            {/* Label */}
            <p className="text-xs font-medium uppercase tracking-wider text-(--color-text-secondary)">
                {label}
            </p>

            {/* Value */}
            <p className={`mt-1 text-xl font-bold ${colorClass}`}>{value}</p>

            {/* Description */}
            {description && (
                <p className="mt-2 text-sm leading-relaxed text-(--color-text-secondary)">
                    {description}
                </p>
            )}
        </motion.div>
    );
}
