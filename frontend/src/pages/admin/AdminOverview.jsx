import { Link } from 'react-router-dom';
import { ClipboardCheck, PackageCheck, PackageSearch, Users } from 'lucide-react';
import { adminApi } from '../../api/services.js';
import { useToast } from '../../context/ToastContext.jsx';
import useFetch from '../../hooks/useFetch.js';
import { byNewest } from '../../utils/format.js';
import PageHeader from '../../components/PageHeader.jsx';
import StatCard from '../../components/StatCard.jsx';
import ClaimCard from '../../components/ClaimCard.jsx';
import ClaimDecision from '../../components/ClaimDecision.jsx';
import ErrorState from '../../components/ErrorState.jsx';
import EmptyState from '../../components/EmptyState.jsx';
import LoadingGrid from '../../components/LoadingGrid.jsx';

export default function AdminOverview() {
  const toast = useToast();
  const { data, loading, error, reload } = useFetch(async () => {
    const [stats, claims] = await Promise.all([adminApi.dashboard(), adminApi.claims()]);
    return { stats, pending: claims.filter((c) => c.status === 'PENDING').sort(byNewest) };
  });

  if (error) return <><PageHeader title="Overview" /><ErrorState message={error} onRetry={reload} /></>;

  const stats = data?.stats;
  return (
    <>
      <PageHeader title="Overview" description="Activity across the portal." />

      <div className="stat-grid stat-grid-4">
        <StatCard icon={Users} label="Users" value={stats?.totalUsers} />
        <StatCard icon={PackageSearch} label="Lost reports" value={stats?.totalLostItems} tone="lost" />
        <StatCard icon={PackageCheck} label="Found items" value={stats?.totalFoundItems} tone="found" />
        <StatCard icon={ClipboardCheck} label="Claims" value={stats?.totalClaims} tone="tag" />
      </div>

      <section className="section">
        <div className="section-head">
          <h2>Waiting for review</h2>
          <Link to="/admin/claims" className="link">All claims</Link>
        </div>
        {loading ? (
          <LoadingGrid count={2} />
        ) : data.pending.length ? (
          <div className="grid-claims">
            {data.pending.slice(0, 4).map((claim) => (
              <ClaimCard
                key={claim.id}
                claim={claim}
                actions={<ClaimDecision claim={claim} onDone={(msg) => { toast.success(msg); reload(); }} onError={toast.error} />}
              />
            ))}
          </div>
        ) : (
          <EmptyState icon={ClipboardCheck} title="No claims are waiting" text="New claims will appear here for review." />
        )}
      </section>
    </>
  );
}
