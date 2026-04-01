import {
    LayoutDashboard,
    ArrowLeftRight,
    Lightbulb,
    ShieldCheck,
    Eye,
    X,
} from 'lucide-react';
import { useStore } from '../../store/useStore';
import type { Page } from '../../types';

const navItems: { id: Page; label: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { id: 'transactions', label: 'Transactions', icon: <ArrowLeftRight size={20} /> },
    { id: 'insights', label: 'Insights', icon: <Lightbulb size={20} /> },
];

interface SidebarProps {
    mobileOpen: boolean;
    onClose: () => void;
}

export default function Sidebar({ mobileOpen, onClose }: SidebarProps) {
    const activePage = useStore((s) => s.activePage);
    const setActivePage = useStore((s) => s.setActivePage);
    const role = useStore((s) => s.role);
    const toggleRole = useStore((s) => s.toggleRole);

    const handleNav = (page: Page) => {
        setActivePage(page);
        onClose();
    };

    return (
        <>
            {/* Backdrop — mobile only */}
            {mobileOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/40 lg:hidden"
                    onClick={onClose}
                />
            )}

            <aside
                className={`
          fixed inset-y-0 left-0 z-50 flex w-64 flex-col
          border-r border-(--color-border) bg-(--color-surface)
          transition-transform duration-200
          lg:static lg:translate-x-0
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
            >
                {/* Logo / Brand */}
                <div className="flex h-16 items-center justify-between border-b border-(--color-border) px-5">
                    <span className="text-lg font-bold text-(--color-accent)">
                        💰 Finance Dashboard
                    </span>
                    <button
                        onClick={onClose}
                        className="text-(--color-text-secondary) lg:hidden"
                        aria-label="Close sidebar"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 space-y-1 px-3 py-4">
                    {navItems.map((item) => {
                        const isActive = activePage === item.id;
                        return (
                            <button
                                key={item.id}
                                onClick={() => handleNav(item.id)}
                                className={`
                  flex w-full items-center gap-3 rounded-xl px-4 py-2.5
                  text-sm font-medium transition-colors
                  ${isActive
                                        ? 'bg-(--color-accent-light) text-(--color-accent)'
                                        : 'text-(--color-text-secondary) hover:bg-(--color-surface-alt)'
                                    }
                `}
                            >
                                {item.icon}
                                {item.label}
                            </button>
                        );
                    })}
                </nav>

                {/* Role Switcher */}
                <div className="border-t border-(--color-border) px-4 py-4">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-(--color-text-secondary)">
                        Role
                    </p>
                    <button
                        onClick={toggleRole}
                        className={`
              flex w-full items-center gap-2 rounded-xl px-4 py-2.5
              text-sm font-medium transition-colors
              ${role === 'admin'
                                ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300'
                                : 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300'
                            }
            `}
                    >
                        {role === 'admin' ? <ShieldCheck size={16} /> : <Eye size={16} />}
                        {role === 'admin' ? 'Admin' : 'Viewer'}
                        <span className="ml-auto text-xs opacity-60">click to switch</span>
                    </button>
                </div>
            </aside>
        </>
    );
}
