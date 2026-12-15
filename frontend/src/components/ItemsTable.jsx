import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import useFetch from '../hooks/useFetch.js';
import { byNewest, formatDate, ticketNo } from '../utils/format.js';
import DataTable from './DataTable.jsx';
import ErrorState from './ErrorState.jsx';

/** Admin table of lost or found items, with search. */
export default function ItemsTable({ fetcher }) {
  const { data, loading, error, reload } = useFetch(fetcher);
  const [query, setQuery] = useState('');

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return [...(data || [])]
      .sort(byNewest)
      .filter((i) => !q || [i.itemName, i.category, i.location, i.description].some((v) => (v || '').toLowerCase().includes(q)));
  }, [data, query]);

  const columns = [
    { key: 'id', label: 'No.', render: (i) => ticketNo(i.id) },
    { key: 'itemName', label: 'Item', render: (i) => <strong>{i.itemName || 'Unnamed item'}</strong> },
    { key: 'category', label: 'Category' },
    { key: 'location', label: 'Location' },
    { key: 'date', label: 'Date', render: (i) => formatDate(i.date) },
    { key: 'description', label: 'Description', render: (i) => <span className="cell-clamp">{i.description || '—'}</span> },
  ];

  if (error) return <ErrorState message={error} onRetry={reload} />;

  return (
    <>
      <div className="filters">
        <div className="search">
          <Search size={17} aria-hidden="true" />
          <input type="search" className="input" placeholder="Search items" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search items" />
        </div>
        <span className="filters-count">{rows.length} {rows.length === 1 ? 'item' : 'items'}</span>
      </div>
      {loading ? <p className="muted">Loading items…</p> : <DataTable columns={columns} rows={rows} empty="No items found." />}
    </>
  );
}
