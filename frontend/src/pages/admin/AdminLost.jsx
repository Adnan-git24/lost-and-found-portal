import { adminApi } from '../../api/services.js';
import PageHeader from '../../components/PageHeader.jsx';
import ItemsTable from '../../components/ItemsTable.jsx';

export default function AdminLost() {
  return (
    <>
      <PageHeader title="Lost items" description="Every lost report in the system." />
      <ItemsTable fetcher={adminApi.lost} />
    </>
  );
}
