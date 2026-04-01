import type { ReactNode } from 'react';

interface SectionWrapperProps {
    title: string;
    subtitle?: string;
    children: ReactNode;
    action?: ReactNode;
    className?: string;
}

export default function SectionWrapper({
    title,
    subtitle,
    children,
    action,
    className = '',
}: SectionWrapperProps) {
    return (
        <section className={`space-y-4 ${className}`}>
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-lg font-semibold text-(--color-text-primary)">
                        {title}
                    </h2>
                    {subtitle && (
                        <p className="text-sm text-(--color-text-secondary)">{subtitle}</p>
                    )}
                </div>
                {action && <div>{action}</div>}
            </div>
            {children}
        </section>
    );
}
