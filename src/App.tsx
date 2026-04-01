import { AnimatePresence } from 'framer-motion';
import Layout from './components/layout/Layout';
import DashboardPage from './pages/DashboardPage';
import TransactionsPage from './pages/TransactionsPage';
import InsightsPage from './pages/InsightsPage';
import { useStore } from './store/useStore';

export default function App() {
  const activePage = useStore((s) => s.activePage);

  return (
    <Layout>
      <AnimatePresence mode="wait">
        {activePage === 'dashboard' && <DashboardPage key="dashboard" />}
        {activePage === 'transactions' && <TransactionsPage key="transactions" />}
        {activePage === 'insights' && <InsightsPage key="insights" />}
      </AnimatePresence>
    </Layout>
  );
}
