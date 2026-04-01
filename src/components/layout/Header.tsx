import { Sun, Moon } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { useEffect, useState } from 'react';

const pageTitle: Record<string, string> = {
    dashboard: 'Dashboard',
    transactions: 'Transactions',
    insights: 'Insights',
};

export default function Header() {
    const activePage = useStore((s) => s.activePage);
    const [dark, setDark] = useState(() => {
        const saved = localStorage.getItem('theme');
        if (saved) return saved === 'dark';
        return window.matchMedia('(prefers-color-scheme: dark)').matches;
    });

    useEffect(() => {
        document.documentElement.classList.toggle('dark', dark);
        localStorage.setItem('theme', dark ? 'dark' : 'light');
    }, [dark]);

    // pageTitle is defined outside the component

    return (
        <header className="flex h-16 items-center justify-between border-b border-(--color-border) bg-(--color-surface) px-6">
            {/* Page title — visible on mobile (sidebar hidden) */}
            <h1 className="text-xl font-semibold text-(--color-text-primary)">
                {pageTitle[activePage] ?? 'Dashboard'}
            </h1>

            {/* Right side: theme toggle */}
            <button
                onClick={() => setDark((prev) => !prev)}
                className="flex items-center gap-2 rounded-lg border border-(--color-border) px-3 py-2 text-sm text-(--color-text-secondary) transition-colors hover:bg-(--color-surface-alt)"
                aria-label="Toggle theme"
            >
                {dark ? <Sun size={16} /> : <Moon size={16} />}
                <span className="hidden sm:inline">{dark ? 'Light' : 'Dark'}</span>
            </button>
        </header>
    );
}
