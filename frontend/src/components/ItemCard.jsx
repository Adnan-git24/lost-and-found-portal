import { CalendarDays, MapPin, PackageCheck, PackageSearch } from 'lucide-react';
import { formatDate, ticketNo } from '../utils/format.js';

/** An item shown as a claim ticket: coloured stub with its number, details on the right. */
export default function ItemCard({ item, kind, actions }) {
  const Icon = kind === 'lost' ? PackageSearch : PackageCheck;
  return (
    <article className={`ticket ticket-${kind}`}>
      <div className="ticket-stub">
        <Icon size={22} aria-hidden="true" />
        <span className="ticket-kind">{kind === 'lost' ? 'Lost' : 'Found'}</span>
        <span className="ticket-no">No. {ticketNo(item.id)}</span>
      </div>
      <div className="ticket-body">
        <div className="ticket-top">
          <h3>{item.itemName || 'Unnamed item'}</h3>
          <span className="chip">{item.category || 'Other'}</span>
        </div>
        {item.description && <p className="ticket-desc">{item.description}</p>}
        <ul className="ticket-meta">
          <li>
            <MapPin size={15} aria-hidden="true" />
            {item.location || 'Location not given'}
          </li>
          <li>
            <CalendarDays size={15} aria-hidden="true" />
            {formatDate(item.date)}
          </li>
        </ul>
        {actions && <div className="ticket-actions">{actions}</div>}
      </div>
    </article>
  );
}
