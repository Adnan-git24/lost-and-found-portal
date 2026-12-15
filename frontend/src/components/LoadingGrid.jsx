export default function LoadingGrid({ count = 6 }) {
  return (
    <div className="grid-cards" aria-busy="true" aria-label="Loading">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="ticket ticket-skeleton">
          <div className="ticket-stub" />
          <div className="ticket-body">
            <span className="sk sk-title" />
            <span className="sk" />
            <span className="sk sk-short" />
          </div>
        </div>
      ))}
    </div>
  );
}
