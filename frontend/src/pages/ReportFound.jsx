import { useNavigate } from 'react-router-dom';
import { foundApi } from '../api/services.js';
import { useToast } from '../context/ToastContext.jsx';
import PageHeader from '../components/PageHeader.jsx';
import ItemForm from '../components/ItemForm.jsx';

export default function ReportFound() {
  const navigate = useNavigate();
  const toast = useToast();

  async function handleSubmit(item) {
    await foundApi.add(item);
    toast.success('Found item reported. Thank you.');
    navigate('/found');
  }

  return (
    <>
      <PageHeader title="Report a found item" description="Describe what you found so its owner can recognise it." />
      <ItemForm onSubmit={handleSubmit} submitLabel="Report found item" locationLabel="Where did you find it?" dateLabel="Date found" />
    </>
  );
}
