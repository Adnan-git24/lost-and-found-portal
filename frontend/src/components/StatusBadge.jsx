import { Check, Clock3, X } from 'lucide-react';
import { CLAIM_STATUS } from '../utils/constants.js';

const ICONS = { pending: Clock3, approved: Check, rejected: X };

export default function StatusBadge({ status }) {
  const meta = CLAIM_STATUS[status] || { label: status || 'Unknown', tone: 'pending' };
  const Icon = ICONS[meta.tone] || Clock3;
  return (
    <span className={`badge badge-${meta.tone}`}>
      <Icon size={13} aria-hidden="true" />
      {meta.label}
    </span>
  );
}
