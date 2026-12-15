import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ClipboardList } from 'lucide-react';
import { claimApi } from '../api/services.js';
import useFetch from '../hooks/useFetch.js';
import { byNewest } from '../utils/format.js';
import PageHeader from '../components/PageHeader.jsx';
import ClaimCard from '../components/ClaimCard.jsx';
import LoadingGrid from '../components/LoadingGrid.jsx';
import ErrorState from '../components/ErrorState.jsx';
import EmptyState from '../components/EmptyState.jsx';

const FILTERS = [
  { key: 'ALL', label: 'All' },
  { key: 'PENDING', label: 'Pending' },
  { key: 'APPROVED', label: 'Approved' },
  { key: 'REJECTED', label: 'Rejected' },
];

export default function Claims() {
  const { data, loading, error, reload } = useFetch(claimApi.all);
  const [filter, setFilter] = useState('ALL');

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
      <PageHeader title="Claims" description="Ownership claims and where they stand." />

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
                <ClaimCard key={claim.id} claim={claim} />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={ClipboardList}
              title={data.length ? 'No claims with this status' : 'No claims yet'}
              text={data.length ? 'Try another filter.' : 'Find your item in the found list and claim it.'}
              action={!data.length ? <Link className="btn btn-primary" to="/found">Browse found items</Link> : null}
            />
          )}
        </>
      )}
    </>
  );
}
