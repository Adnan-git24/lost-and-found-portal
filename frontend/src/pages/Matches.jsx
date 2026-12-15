import { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { SearchX } from 'lucide-react';
import { lostApi, matchApi } from '../api/services.js';
import useFetch from '../hooks/useFetch.js';
import { byNewest, ticketNo } from '../utils/format.js';
import PageHeader from '../components/PageHeader.jsx';
import ItemCard from '../components/ItemCard.jsx';
import LoadingGrid from '../components/LoadingGrid.jsx';
import ErrorState from '../components/ErrorState.jsx';
import EmptyState from '../components/EmptyState.jsx';

export default function Matches() {
  const [params, setParams] = useSearchParams();
  const lostId = params.get('lostId') || '';

  const lostList = useFetch(lostApi.all);
  const matches = useFetch(() => (lostId ? matchApi.forLost(lostId) : Promise.resolve(null)), [lostId]);

  const options = [...(lostList.data || [])].sort(byNewest);
  const selected = options.find((o) => String(o.id) === lostId);

  // Keep the URL tidy if the id no longer exists.
  useEffect(() => {
    if (lostId && lostList.data && !selected) setParams({}, { replace: true });
  }, [lostId, lostList.data, selected, setParams]);

  return (
    <>
      <PageHeader title="Find matches" description="Choose one of your lost reports to see found items with a similar name, category or place." />

      <div className="panel picker">
        <label htmlFor="lostId">Lost report</label>
        <select id="lostId" className="select" value={lostId} onChange={(e) => setParams(e.target.value ? { lostId: e.target.value } : {})} disabled={lostList.loading}>
          <option value="">{lostList.loading ? 'Loading…' : 'Select a lost report'}</option>
          {options.map((o) => (
            <option key={o.id} value={o.id}>No. {ticketNo(o.id)} · {o.itemName || 'Unnamed item'}</option>
          ))}
        </select>
      </div>

      {lostList.error && <ErrorState message={lostList.error} onRetry={lostList.reload} />}

      {!lostId && !lostList.error && (
        <EmptyState
          icon={SearchX}
          title="Pick a lost report to begin"
          text={options.length || lostList.loading ? 'Matches appear here once you choose one.' : 'You need a lost report before we can look for matches.'}
          action={!options.length && !lostList.loading ? <Link className="btn btn-primary" to="/lost/new">Report a lost item</Link> : null}
        />
      )}

      {lostId && matches.loading && <LoadingGrid count={3} />}
      {lostId && matches.error && <ErrorState message={matches.error} onRetry={matches.reload} />}

      {lostId && matches.data && (
        <section className="section">
          <div className="section-head">
            <h2>{matches.data.length ? `${matches.data.length} possible ${matches.data.length === 1 ? 'match' : 'matches'}` : 'No matches yet'}</h2>
          </div>
          {matches.data.length ? (
            <div className="grid-cards">
              {matches.data.map((item) => (
                <ItemCard
                  key={item.id}
                  item={item}
                  kind="found"
                  actions={<Link className="btn btn-primary btn-sm" to={`/claims/new?foundId=${item.id}&lostId=${lostId}`}>Claim this item</Link>}
                />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={SearchX}
              title="Nothing found that looks similar"
              text="Nobody has handed in a matching item yet. Check again later, or browse everything that has been found."
              action={<Link className="btn btn-secondary" to="/found">Browse found items</Link>}
            />
          )}
        </section>
      )}
    </>
  );
}
