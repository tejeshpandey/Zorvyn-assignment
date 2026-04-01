import { Inbox } from 'lucide-react';

interface EmptyStateProps {
    icon?: React.ReactNode;
    title: string;
    description?: string;
}

export default function EmptyState({
    icon,
    title,
    description,
}: EmptyStateProps) {
    return (
        <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="mb-4 text-(--color-text-secondary) opacity-40">
                {icon ?? <Inbox size={48} />}
            </div>
            <h3 className="text-base font-medium text-(--color-text-primary)">
                {title}
            </h3>
            {description && (
                <p className="mt-1 max-w-xs text-sm text-(--color-text-secondary)">
                    {description}
                </p>
            )}
        </div>
    );
}
