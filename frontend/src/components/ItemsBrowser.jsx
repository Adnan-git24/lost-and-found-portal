import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { foundApi, lostApi } from '../api/services.js';
import useFetch from '../hooks/useFetch.js';
import { CATEGORIES } from '../utils/constants.js';
import { byNewest } from '../utils/format.js';
import ItemCard from './ItemCard.jsx';
import LoadingGrid from './LoadingGrid.jsx';
import ErrorState from './ErrorState.jsx';
import EmptyState from './EmptyState.jsx';

/** Searchable, filterable list of lost or found items. */
export default function ItemsBrowser({ kind, renderActions, emptyAction }) {
  const { data, loading, error, reload } = useFetch(kind === 'lost' ? lostApi.all : foundApi.all, [kind]);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return [...(data || [])]
      .sort(byNewest)
      .filter((item) => !category || item.category === category)
      .filter(
        (item) =>
          !q || [item.itemName, item.description, item.location].some((v) => (v || '').toLowerCase().includes(q))
      );
  }, [data, query, category]);

  if (loading) return <LoadingGrid />;
  if (error) return <ErrorState message={error} onRetry={reload} />;

  return (
    <>
      <div className="filters">
        <div className="search">
          <Search size={17} aria-hidden="true" />
          <input
            type="search"
            className="input"
            placeholder="Search by name, description or place"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search items"
          />
        </div>
        <select className="select" value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Filter by category">
          <option value="">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <span className="filters-count">
          {items.length} {items.length === 1 ? 'item' : 'items'}
        </span>
      </div>

      {items.length === 0 ? (
        <EmptyState
          title={data?.length ? 'No items match your search' : `No ${kind} items reported yet`}
          text={data?.length ? 'Try a different word or clear the category filter.' : 'New reports will appear here.'}
          action={!data?.length ? emptyAction : null}
        />
      ) : (
        <div className="grid-cards">
          {items.map((item) => (
            <ItemCard key={item.id} item={item} kind={kind} actions={renderActions?.(item)} />
          ))}
        </div>
      )}
    </>
  );
}
