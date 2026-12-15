export default function StatCard({ icon: Icon, label, value, tone = 'primary' }) {
  return (
    <div className="stat">
      <span className={`stat-icon tone-${tone}`}>
        <Icon size={20} aria-hidden="true" />
      </span>
      <div>
        <div className="stat-value">{value ?? '–'}</div>
        <div className="stat-label">{label}</div>
      </div>
    </div>
  );
}
