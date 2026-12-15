import { useMemo, useState } from 'react';
import { Search, Trash2 } from 'lucide-react';
import { adminApi } from '../../api/services.js';
import { useAuth } from '../../context/AuthContext.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import useFetch from '../../hooks/useFetch.js';
import PageHeader from '../../components/PageHeader.jsx';
import DataTable from '../../components/DataTable.jsx';
import ConfirmDialog from '../../components/ConfirmDialog.jsx';
import ErrorState from '../../components/ErrorState.jsx';

export default function AdminUsers() {
  const { user: me } = useAuth();
  const toast = useToast();
  const { data, loading, error, reload } = useFetch(adminApi.users);
  const [query, setQuery] = useState('');
  const [target, setTarget] = useState(null);
  const [busy, setBusy] = useState(false);

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (data || []).filter((u) => !q || `${u.name} ${u.email}`.toLowerCase().includes(q));
  }, [data, query]);

  async function confirmDelete() {
    setBusy(true);
    try {
      await adminApi.deleteUser(target.id);
      toast.success(`${target.name} was deleted.`);
      setTarget(null);
      reload();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
    }
  }

  const columns = [
    { key: 'name', label: 'Name', render: (u) => <strong>{u.name}</strong> },
    { key: 'email', label: 'Email' },
    { key: 'role', label: 'Role', render: (u) => <span className={`badge ${u.role === 'ADMIN' ? 'badge-approved' : 'badge-neutral'}`}>{u.role === 'ADMIN' ? 'Admin' : 'User'}</span> },
    {
      key: 'actions',
      label: 'Actions',
      render: (u) =>
        u.id === me?.id ? (
          <span className="muted">You</span>
        ) : (
          <button type="button" className="btn btn-danger-ghost btn-sm" onClick={() => setTarget(u)}>
            <Trash2 size={15} aria-hidden="true" /> Delete
          </button>
        ),
    },
  ];

  return (
    <>
      <PageHeader title="Users" description="People who have registered on the portal." />
      {error ? (
        <ErrorState message={error} onRetry={reload} />
      ) : (
        <>
          <div className="filters">
            <div className="search">
              <Search size={17} aria-hidden="true" />
              <input type="search" className="input" placeholder="Search by name or email" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search users" />
            </div>
            <span className="filters-count">{rows.length} {rows.length === 1 ? 'user' : 'users'}</span>
          </div>
          {loading ? <p className="muted">Loading users…</p> : <DataTable columns={columns} rows={rows} empty="No users found." />}
        </>
      )}

      {target && (
        <ConfirmDialog
          title="Delete this user?"
          text={`${target.name} (${target.email}) will lose access. This cannot be undone.`}
          confirmLabel="Delete user"
          busy={busy}
          onConfirm={confirmDelete}
          onCancel={() => setTarget(null)}
        />
      )}
    </>
  );
}
