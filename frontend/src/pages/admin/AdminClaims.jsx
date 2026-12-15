import { useMemo, useState } from 'react';
import { ClipboardList } from 'lucide-react';
import { adminApi } from '../../api/services.js';
import { useToast } from '../../context/ToastContext.jsx';
import useFetch from '../../hooks/useFetch.js';
import { byNewest } from '../../utils/format.js';
import PageHeader from '../../components/PageHeader.jsx';
import ClaimCard from '../../components/ClaimCard.jsx';
import ClaimDecision from '../../components/ClaimDecision.jsx';
import LoadingGrid from '../../components/LoadingGrid.jsx';
import ErrorState from '../../components/ErrorState.jsx';
import EmptyState from '../../components/EmptyState.jsx';

const FILTERS = [
  { key: 'PENDING', label: 'Pending' },
  { key: 'APPROVED', label: 'Approved' },
  { key: 'REJECTED', label: 'Rejected' },
  { key: 'ALL', label: 'All' },
];

export default function AdminClaims() {
  const toast = useToast();
  const { data, loading, error, reload } = useFetch(adminApi.claims);
  const [filter, setFilter] = useState('PENDING');

  const counts = useMemo(() => {
    const c = { ALL: data?.length || 0, PENDING: 0, APPROVED: 0, REJECTED: 0 };
    (data || []).forEach((claim) => {
      if (c[claim.status] !== undefined) c[claim.status] += 1;
    });
    return c;
  }, [data]);

  const claims = useMemo(
    () => [...(data || [])].sort(byNewest).filter((c) => filter === 'ALL' || c.status === filter),
    [data, filter]
  );

  return (
    <>
      <PageHeader title="Claims" description="Compare each claim with the found item, then approve or reject it." />

      {loading && <LoadingGrid count={3} />}
      {error && <ErrorState message={error} onRetry={reload} />}

      {data && (
        <>
          <div className="chips" role="tablist" aria-label="Filter claims by status">
            {FILTERS.map((f) => (
              <button key={f.key} type="button" role="tab" aria-selected={filter === f.key} className={`chip-btn${filter === f.key ? ' is-active' : ''}`} onClick={() => setFilter(f.key)}>
                {f.label} <span>{counts[f.key]}</span>
              </button>
            ))}
          </div>

          {claims.length ? (
            <div className="grid-claims">
              {claims.map((claim) => (
                <ClaimCard
                  key={claim.id}
                  claim={claim}
                  actions={
                    claim.status === 'PENDING' ? (
                      <ClaimDecision claim={claim} onDone={(msg) => { toast.success(msg); reload(); }} onError={toast.error} />
                    ) : null
                  }
                />
              ))}
            </div>
          ) : (
            <EmptyState icon={ClipboardList} title="No claims in this view" text="Try another status." />
          )}
        </>
      )}
    </>
  );
}
