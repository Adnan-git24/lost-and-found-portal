import { useNavigate } from 'react-router-dom';
import { lostApi } from '../api/services.js';
import { useToast } from '../context/ToastContext.jsx';
import PageHeader from '../components/PageHeader.jsx';
import ItemForm from '../components/ItemForm.jsx';

export default function ReportLost() {
  const navigate = useNavigate();
  const toast = useToast();

  async function handleSubmit(item) {
    const saved = await lostApi.add(item);
    toast.success('Lost item reported. Check for matches next.');
    navigate(`/matches?lostId=${saved.id}`);
  }

  return (
    <>
      <PageHeader title="Report a lost item" description="The more detail you give, the easier it is to match." />
      <ItemForm onSubmit={handleSubmit} submitLabel="Report lost item" locationLabel="Where did you lose it?" dateLabel="Date lost" />
    </>
  );
}
