import { adminApi } from '../../api/services.js';
import PageHeader from '../../components/PageHeader.jsx';
import ItemsTable from '../../components/ItemsTable.jsx';

export default function AdminFound() {
  return (
    <>
      <PageHeader title="Found items" description="Every found item in the system." />
      <ItemsTable fetcher={adminApi.found} />
    </>
  );
}
