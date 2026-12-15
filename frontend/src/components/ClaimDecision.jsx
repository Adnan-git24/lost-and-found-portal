import { useState } from 'react';
import { Check, X } from 'lucide-react';
import { adminApi } from '../api/services.js';

/** Approve / reject buttons for a pending claim. */
export default function ClaimDecision({ claim, onDone, onError }) {
  const [busy, setBusy] = useState(false);

  async function decide(approve) {
    setBusy(true);
    try {
      await (approve ? adminApi.approveClaim(claim.id) : adminApi.rejectClaim(claim.id));
      onDone(approve ? `Claim #${claim.id} approved.` : `Claim #${claim.id} rejected.`);
    } catch (err) {
      onError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <button type="button" className="btn btn-success btn-sm" disabled={busy} onClick={() => decide(true)}>
        <Check size={16} aria-hidden="true" /> Approve
      </button>
      <button type="button" className="btn btn-danger-ghost btn-sm" disabled={busy} onClick={() => decide(false)}>
        <X size={16} aria-hidden="true" /> Reject
      </button>
    </>
  );
}
