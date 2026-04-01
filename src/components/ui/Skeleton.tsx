interface SkeletonProps {
    className?: string;
    /** Width class, e.g. "w-full" or "w-32" */
    width?: string;
    /** Height class, e.g. "h-4" or "h-10" */
    height?: string;
    /** Use "rounded-full" for avatar-like circles */
    rounded?: string;
}

export default function Skeleton({
    className = '',
    width = 'w-full',
    height = 'h-4',
    rounded = 'rounded-lg',
}: SkeletonProps) {
    return (
        <div
            className={`
        animate-pulse bg-(--color-border)
        ${width} ${height} ${rounded} ${className}
      `}
        />
    );
}

// ===== Pre-built Skeleton Patterns =====

export function CardSkeleton() {
    return (
        <div className="space-y-3 rounded-2xl border border-(--color-border) bg-(--color-surface) p-5">
            <Skeleton width="w-24" height="h-3" />
            <Skeleton width="w-32" height="h-8" />
            <Skeleton width="w-16" height="h-3" />
        </div>
    );
}

export function TableRowSkeleton() {
    return (
        <div className="flex items-center gap-4 border-b border-(--color-border) px-4 py-3">
            <Skeleton width="w-24" height="h-4" />
            <Skeleton width="w-40" height="h-4" />
            <Skeleton width="w-20" height="h-4" />
            <Skeleton width="w-16" height="h-4" />
            <Skeleton width="w-20" height="h-4" />
        </div>
    );
}

export function ChartSkeleton() {
    return (
        <div className="flex h-64 items-end justify-between gap-2 rounded-2xl border border-(--color-border) bg-(--color-surface) p-5">
            {[40, 65, 50, 80, 55, 70, 45].map((h, i) => (
                <Skeleton
                    key={i}
                    width="w-full"
                    height={`h-[${h}%]`}
                    className="min-w-3"
                    rounded="rounded-t-md"
                />
            ))}
        </div>
    );
}
