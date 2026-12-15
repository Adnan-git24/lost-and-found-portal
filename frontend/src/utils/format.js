/** Accepts "2026-05-10" or the [2026, 5, 10] array form Jackson can emit. */
export function toDate(value) {
  if (!value) return null;
  if (Array.isArray(value)) {
    const [y, m, d] = value;
    return new Date(y, m - 1, d);
  }
  const text = String(value);
  const date = new Date(text.length === 10 ? `${text}T00:00:00` : text);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function formatDate(value) {
  const date = toDate(value);
  return date ? date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '—';
}

export function todayISO() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

export const ticketNo = (id) => String(id ?? 0).padStart(3, '0');

export const byNewest = (a, b) => (b.id ?? 0) - (a.id ?? 0);
