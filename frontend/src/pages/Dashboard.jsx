import { Link } from 'react-router-dom';
import { ClipboardCheck, FilePlus2, GitCompareArrows, PackageCheck, PackagePlus, PackageSearch } from 'lucide-react';
import { claimApi, foundApi, lostApi } from '../api/services.js';
import { useAuth } from '../context/AuthContext.jsx';
import useFetch from '../hooks/useFetch.js';
import { byNewest } from '../utils/format.js';
import PageHeader from '../components/PageHeader.jsx';
import StatCard from '../components/StatCard.jsx';
import ItemCard from '../components/ItemCard.jsx';
import LoadingGrid from '../components/LoadingGrid.jsx';
import ErrorState from '../components/ErrorState.jsx';
import EmptyState from '../components/EmptyState.jsx';

const ACTIONS = [
  { to: '/lost/new', icon: FilePlus2, title: 'Report a lost item', text: 'Tell us what went missing and where.' },
  { to: '/found/new', icon: PackagePlus, title: 'Report a found item', text: 'Help an owner get their item back.' },
  { to: '/matches', icon: GitCompareArrows, title: 'Find matches', text: 'Check your lost report against found items.' },
];

export default function Dashboard() {
  const { user } = useAuth();
  const { data, loading, error, reload } = useFetch(async () => {
    const [lost, found, claims] = await Promise.all([lostApi.all(), foundApi.all(), claimApi.all()]);
    return { lost, found, claims };
  });

  const firstName = (user?.name || '').split(' ')[0];
  const recentFound = data ? [...data.found].sort(byNewest).slice(0, 3) : [];

  return (
    <>
      <PageHeader title={`Welcome back, ${firstName}`} description="Report an item, look for a match, or follow up on a claim." />

      <div className="action-grid">
        {ACTIONS.map(({ to, icon: Icon, title, text }) => (
          <Link key={to} to={to} className="action-tile">
            <Icon size={22} aria-hidden="true" />
            <strong>{title}</strong>
            <span>{text}</span>
          </Link>
        ))}
      </div>

      {error ? (
        <ErrorState message={error} onRetry={reload} />
      ) : (
        <>
          <div className="stat-grid">
            <StatCard icon={PackageSearch} label="Lost reports" value={data?.lost.length} tone="lost" />
            <StatCard icon={PackageCheck} label="Found items" value={data?.found.length} tone="found" />
            <StatCard icon={ClipboardCheck} label="Pending claims" value={data?.claims.filter((c) => c.status === 'PENDING').length} tone="tag" />
          </div>

          <section className="section">
            <div className="section-head">
              <h2>Recently found</h2>
              <Link to="/found" className="link">View all found items</Link>
            </div>
            {loading ? (
              <LoadingGrid count={3} />
            ) : recentFound.length ? (
              <div className="grid-cards">
                {recentFound.map((item) => (
                  <ItemCard key={item.id} item={item} kind="found" />
                ))}
              </div>
            ) : (
              <EmptyState icon={PackageCheck} title="Nothing has been found yet" text="Items that people hand in will show up here." />
            )}
          </section>
        </>
      )}
    </>
  );
}
