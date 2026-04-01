import { Lightbulb } from 'lucide-react';
import Card from '../ui/Card';
import EmptyState from '../ui/EmptyState';

interface ObservationsListProps {
    observations: string[];
}

export default function ObservationsList({ observations }: ObservationsListProps) {
    if (observations.length === 0) {
        return (
            <Card>
                <EmptyState
                    icon={<Lightbulb size={40} />}
                    title="No observations yet"
                    description="Add more transactions to generate spending insights."
                />
            </Card>
        );
    }

    return (
        <Card>
            <h3 className="mb-4 text-sm font-semibold text-(--color-text-primary)">
                Observations
            </h3>
            <ul className="space-y-3">
                {observations.map((obs, i) => (
                    <li key={i} className="flex gap-3 text-sm leading-relaxed">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-(--color-accent-light) text-xs font-semibold text-(--color-accent)">
                            {i + 1}
                        </span>
                        <span className="text-(--color-text-secondary)">{obs}</span>
                    </li>
                ))}
            </ul>
        </Card>
    );
}
