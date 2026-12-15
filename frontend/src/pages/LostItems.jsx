import { Link } from 'react-router-dom';
import { FilePlus2 } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import ItemsBrowser from '../components/ItemsBrowser.jsx';

export default function LostItems() {
  return (
    <>
      <PageHeader
        title="Lost items"
        description="Everything that has been reported lost."
        actions={
          <Link className="btn btn-primary" to="/lost/new">
            <FilePlus2 size={17} aria-hidden="true" /> Report lost item
          </Link>
        }
      />
      <ItemsBrowser
        kind="lost"
        renderActions={(item) => (
          <Link className="btn btn-secondary btn-sm" to={`/matches?lostId=${item.id}`}>Find matches</Link>
        )}
        emptyAction={<Link className="btn btn-primary" to="/lost/new">Report a lost item</Link>}
      />
    </>
  );
}
