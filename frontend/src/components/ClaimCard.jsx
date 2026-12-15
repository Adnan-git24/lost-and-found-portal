import { formatDate } from '../utils/format.js';
import StatusBadge from './StatusBadge.jsx';

const dash = (v) => v || '—';

/** One ownership claim. `actions` is an optional footer (approve / reject for admins). */
export default function ClaimCard({ claim, actions }) {
  return (
    <article className="panel claim">
      <header className="claim-head">
        <div>
          <h3>Claim #{claim.id}</h3>
          <p className="muted">by {dash(claim.claimantName)}</p>
        </div>
        <StatusBadge status={claim.status} />
      </header>

      <dl className="claim-items">
        <div>
          <dt>Found item</dt>
          <dd>{claim.foundItem?.itemName || '—'}</dd>
        </div>
        <div>
          <dt>Lost report</dt>
          <dd>{claim.lostItem?.itemName || '—'}</dd>
        </div>
      </dl>

      <dl className="claim-details">
        <div><dt>Brand</dt><dd>{dash(claim.brand)}</dd></div>
        <div><dt>Colour</dt><dd>{dash(claim.color)}</dd></div>
        <div><dt>Unique mark</dt><dd>{dash(claim.uniqueMark)}</dd></div>
        <div><dt>Found on</dt><dd>{formatDate(claim.foundItem?.date)}</dd></div>
      </dl>

      {claim.description && <p className="claim-proof">{claim.description}</p>}
      {actions && <footer className="claim-actions">{actions}</footer>}
    </article>
  );
}
