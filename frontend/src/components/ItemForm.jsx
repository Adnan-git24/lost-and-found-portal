import { useState } from 'react';
import { AlertCircle } from 'lucide-react';
import { CATEGORIES } from '../utils/constants.js';
import { todayISO } from '../utils/format.js';
import Field from './Field.jsx';

const EMPTY = { itemName: '', category: '', location: '', date: '', description: '' };

/** Shared form for reporting a lost or a found item. */
export default function ItemForm({ onSubmit, submitLabel, locationLabel, dateLabel }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);

  const set = (key) => (e) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    setErrors((errs) => ({ ...errs, [key]: undefined }));
  };

  function validate() {
    const next = {};
    if (!values.itemName.trim()) next.itemName = 'Enter what the item is.';
    if (!values.category) next.category = 'Choose a category.';
    if (!values.location.trim()) next.location = 'Enter a place.';
    if (!values.date) next.date = 'Choose a date.';
    else if (values.date > todayISO()) next.date = 'The date cannot be in the future.';
    return next;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length) return;
    setSaving(true);
    setFormError('');
    try {
      await onSubmit({
        itemName: values.itemName.trim(),
        category: values.category,
        location: values.location.trim(),
        date: values.date,
        description: values.description.trim(),
      });
    } catch (err) {
      setFormError(err.message);
      setSaving(false);
    }
  }

  return (
    <form className="panel form-panel" onSubmit={handleSubmit} noValidate>
      {formError && (
        <div className="alert alert-error" role="alert">
          <AlertCircle size={18} aria-hidden="true" />
          {formError}
        </div>
      )}
      <div className="form-grid">
        <Field label="Item name" htmlFor="itemName" error={errors.itemName}>
          <input id="itemName" className="input" value={values.itemName} onChange={set('itemName')} placeholder="e.g. Black wallet" aria-invalid={!!errors.itemName} />
        </Field>
        <Field label="Category" htmlFor="category" error={errors.category}>
          <select id="category" className="select" value={values.category} onChange={set('category')} aria-invalid={!!errors.category}>
            <option value="">Select a category</option>
            {CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </Field>
        <Field label={locationLabel} htmlFor="location" error={errors.location}>
          <input id="location" className="input" value={values.location} onChange={set('location')} placeholder="e.g. Library, second floor" aria-invalid={!!errors.location} />
        </Field>
        <Field label={dateLabel} htmlFor="date" error={errors.date}>
          <input id="date" type="date" className="input" max={todayISO()} value={values.date} onChange={set('date')} aria-invalid={!!errors.date} />
        </Field>
        <Field label="Description" htmlFor="description" full hint="Colour, brand, size, and anything that sets it apart.">
          <textarea id="description" className="textarea" rows={4} value={values.description} onChange={set('description')} />
        </Field>
      </div>
      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={saving}>
          {saving ? 'Saving…' : submitLabel}
        </button>
      </div>
    </form>
  );
}
