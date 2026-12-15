import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { AlertCircle, PackageCheck } from 'lucide-react';
import { claimApi, foundApi, lostApi } from '../api/services.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import useFetch from '../hooks/useFetch.js';
import { byNewest, ticketNo } from '../utils/format.js';
import PageHeader from '../components/PageHeader.jsx';
import ItemCard from '../components/ItemCard.jsx';
import Field from '../components/Field.jsx';
import ErrorState from '../components/ErrorState.jsx';
import EmptyState from '../components/EmptyState.jsx';

export default function ClaimForm() {
  const [params] = useSearchParams();
  const foundId = params.get('foundId');
  const { user } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const page = useFetch(async () => {
    if (!foundId) return null;
    const [found, lostList] = await Promise.all([foundApi.get(foundId), lostApi.all()]);
    return { found, lostList: [...lostList].sort(byNewest) };
  }, [foundId]);

  const [values, setValues] = useState({
    lostId: params.get('lostId') || '',
    claimantName: user?.name || '',
    brand: '',
    color: '',
    uniqueMark: '',
    description: '',
  });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [busy, setBusy] = useState(false);

  const set = (key) => (e) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    setErrors((errs) => ({ ...errs, [key]: undefined }));
  };

  if (!foundId) {
    return (
      <>
        <PageHeader title="Claim an item" />
        <EmptyState
          icon={PackageCheck}
          title="Choose the item you want to claim"
          text="Open the found items list and select “This is mine” on the item that belongs to you."
          action={<Link className="btn btn-primary" to="/found">Browse found items</Link>}
        />
      </>
    );
  }

  if (page.error) return <ErrorState message={page.error} onRetry={page.reload} />;
  if (page.loading || !page.data) return <PageHeader title="Claim an item" description="Loading item details…" />;

  function validate() {
    const next = {};
    if (!values.lostId) next.lostId = 'Choose the lost report this claim belongs to.';
    if (!values.claimantName.trim()) next.claimantName = 'Enter your name.';
    if (!values.description.trim()) next.description = 'Describe how you can prove the item is yours.';
    return next;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length) return;
    setBusy(true);
    setFormError('');
    try {
      await claimApi.create({
        claimantName: values.claimantName.trim(),
        brand: values.brand.trim(),
        color: values.color.trim(),
        uniqueMark: values.uniqueMark.trim(),
        description: values.description.trim(),
        foundItemId: Number(foundId),
        lostItemId: Number(values.lostId),
      });
      toast.success('Claim submitted. An admin will review it.');
      navigate('/claims');
    } catch (err) {
      setFormError(err.message);
      setBusy(false);
    }
  }

  return (
    <>
      <PageHeader title="Claim this item" description="Give details only the owner would know. An admin compares them with the item before approving." />

      <div className="claim-layout">
        <div>
          <ItemCard item={page.data.found} kind="found" />
        </div>

        <form className="panel form-panel" onSubmit={handleSubmit} noValidate>
          {formError && (
            <div className="alert alert-error" role="alert">
              <AlertCircle size={18} aria-hidden="true" />
              {formError}
            </div>
          )}
          <div className="form-grid">
            <Field label="Your lost report" htmlFor="lostId" error={errors.lostId} full>
              <select id="lostId" className="select" value={values.lostId} onChange={set('lostId')} aria-invalid={!!errors.lostId}>
                <option value="">Select a lost report</option>
                {page.data.lostList.map((o) => (
                  <option key={o.id} value={o.id}>No. {ticketNo(o.id)} · {o.itemName || 'Unnamed item'}</option>
                ))}
              </select>
            </Field>
            <Field label="Your name" htmlFor="claimantName" error={errors.claimantName} full>
              <input id="claimantName" className="input" value={values.claimantName} onChange={set('claimantName')} />
            </Field>
            <Field label="Brand" htmlFor="brand">
              <input id="brand" className="input" value={values.brand} onChange={set('brand')} />
            </Field>
            <Field label="Colour" htmlFor="color">
              <input id="color" className="input" value={values.color} onChange={set('color')} />
            </Field>
            <Field label="Unique mark" htmlFor="uniqueMark" full hint="A scratch, sticker, engraving or anything else that sets it apart.">
              <input id="uniqueMark" className="input" value={values.uniqueMark} onChange={set('uniqueMark')} />
            </Field>
            <Field label="Proof of ownership" htmlFor="description" error={errors.description} full>
              <textarea id="description" className="textarea" rows={4} value={values.description} onChange={set('description')} aria-invalid={!!errors.description} />
            </Field>
          </div>
          <div className="form-actions">
            <button type="button" className="btn btn-ghost" onClick={() => navigate(-1)}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={busy}>
              {busy ? 'Submitting…' : 'Submit claim'}
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
