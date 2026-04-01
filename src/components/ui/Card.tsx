import { motion } from 'framer-motion';
import { cardHover } from '../../utils/animations';
import type { ReactNode } from 'react';

interface CardProps {
    children: ReactNode;
    className?: string;
    /** Enable subtle lift on hover */
    hoverable?: boolean;
}

export default function Card({
    children,
    className = '',
    hoverable = false,
}: CardProps) {
    const baseClasses = `
    rounded-2xl border border-(--color-border)
    bg-(--color-surface) p-5 shadow-sm
    ${className}
  `;

    if (hoverable) {
        return (
            <motion.div
                className={baseClasses}
                whileHover={cardHover}
                transition={{ duration: 0.15 }}
            >
                {children}
            </motion.div>
        );
    }

    return <div className={baseClasses}>{children}</div>;
}
