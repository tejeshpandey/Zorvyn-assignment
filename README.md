# Finance Dashboard UI

**Zorvyn — Frontend Developer Intern Assignment**

A clean, responsive Finance Dashboard built with React + TypeScript that lets users track financial activity, explore transactions, and gain spending insights — with role-based access control and client-side state management.

---

## How This Meets the Requirements

| Requirement | Implementation |
|---|---|
| Summary cards (Balance, Income, Expenses) | `SummaryCard.tsx` — 3 animated metric cards |
| Time-based visualization | `TrendChart.tsx` — Recharts line chart (monthly income vs expenses) |
| Categorical visualization | `CategoryChart.tsx` — Donut chart (spending by category) |
| Transaction list (date, amount, category, type) | `TransactionTable.tsx` — Sortable table with type/category badges |
| Filtering | Type + category dropdown filters |
| Sorting and search | Sort by date/amount + real-time search by description |
| Role-based UI (Viewer/Admin) | Sidebar toggle — Admin sees CRUD, Viewer is read-only |
| Insights (top category, monthly comparison) | 3 insight cards + bar chart + auto-generated observations |
| State management | Zustand with persist middleware + derived selectors |
| Responsive design | Mobile sidebar, responsive grids, proper spacing |
| Empty/no data states | Graceful messaging on empty search, empty charts |
| Dark mode (optional) | Theme toggle in header, persisted to localStorage |
| Data persistence (optional) | Transactions + role saved to localStorage |
| Animations (optional) | Framer Motion page transitions, hover effects, modals |
| Export (optional) | CSV export of current transaction view |

---

## Features

- **Dashboard Overview** — Summary cards, trend line chart, category donut chart
- **Transactions** — Full CRUD (admin), search, filter by type/category, sort by date/amount, CSV export
- **Insights** — Top spending category, monthly comparison bar chart, auto-generated observations
- **Role Switching** — Admin (full CRUD) / Viewer (read-only) with one-click toggle
- **Dark Mode** — Full theme support with persistence
- **Responsive** — Works on mobile, tablet, and desktop

---

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| React 19 | UI framework |
| Vite | Build tool and dev server |
| TypeScript | Type safety |
| Tailwind CSS v4 | Styling |
| Zustand | State management |
| Recharts | Charts (Line, Pie, Bar) |
| Framer Motion | Animations |
| Lucide React | Icons |

---

## Folder Structure

```
src/
├── types/index.ts                # TypeScript types and constants
├── data/sampleTransactions.ts    # 25 mock transactions (Jan–Mar 2026)
├── utils/
│   ├── helpers.ts                # Formatting, filtering, aggregation, CSV export
│   └── animations.ts             # Framer Motion variants
├── store/
│   ├── useStore.ts               # Zustand store (persist to localStorage)
│   └── selectors.ts              # Derived data hooks
├── components/
│   ├── layout/                   # Layout, Sidebar, Header
│   ├── ui/                       # Card, EmptyState, Skeleton, AnimatedWrappers
│   ├── dashboard/                # SummaryCard, TrendChart, CategoryChart
│   ├── transactions/             # Toolbar, Table, Modal
│   └── insights/                 # InsightCard, MonthlyComparison, ObservationsList
├── pages/                        # DashboardPage, TransactionsPage, InsightsPage
├── App.tsx                       # Page routing with AnimatePresence
└── index.css                     # Tailwind config and theme tokens
```

---

## Setup

```bash
# Clone
git clone https://github.com/<your-username>/Zorvyn-assignment.git
cd Zorvyn-assignment

# Install
npm install

# Run
npm run dev
# Open http://localhost:5173

# Build (optional)
npm run build
```

Requirements: Node.js 18+, npm 9+

---

## Role System

| Role | View | Search/Filter | Add | Edit | Delete |
|------|------|---------------|-----|------|--------|
| Admin | Yes | Yes | Yes | Yes | Yes |
| Viewer | Yes | Yes | No | No | No |

Toggle via the role switcher in the sidebar. Role persists across sessions.

---

## State Management

Zustand store with `persist` middleware handles all application state:

- **transactions** — CRUD operations (persisted to localStorage)
- **filters** — search, type, category, sort (reset on reload)
- **role** — admin or viewer (persisted)
- **activePage** — page navigation state

All totals, chart data, and insights are derived via selector hooks and never stored directly.

---

## Assumptions

1. No backend — all data is client-side with 25 mock transactions
2. Two roles only — Admin (full CRUD) and Viewer (read-only)
3. Transactions persist to localStorage; filters reset on reload
4. USD currency formatting throughout
5. No routing library — simple state-based page switching

---

## Possible Enhancements

- Date range filter
- Budget limits with alerts
- User authentication
- Backend API integration
- Unit tests (Vitest + React Testing Library)

---

## Screenshots

> Add screenshots of the application before submission.

| View | Description |
|------|-------------|
| Dashboard (Light) | Summary cards, trend chart, category donut |
| Transactions | Searchable, sortable table with filters |
| Insights | Top category, monthly comparison, observations |
| Dark Mode | Full dark theme |
| Add/Edit Modal | Form with validation |
| Role Switching | Admin vs Viewer differences |

---

Built as an internship assignment submission for Zorvyn.
