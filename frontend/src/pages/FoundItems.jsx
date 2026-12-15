import { Link } from 'react-router-dom';
import { PackagePlus } from 'lucide-react';
import PageHeader from '../components/PageHeader.jsx';
import ItemsBrowser from '../components/ItemsBrowser.jsx';

export default function FoundItems() {
  return (
    <>
      <PageHeader
        title="Found items"
        description="Items that people have handed in. Is one of them yours?"
        actions={
          <Link className="btn btn-primary" to="/found/new">
            <PackagePlus size={17} aria-hidden="true" /> Report found item
          </Link>
        }
      />
      <ItemsBrowser
        kind="found"
        renderActions={(item) => (
          <Link className="btn btn-secondary btn-sm" to={`/claims/new?foundId=${item.id}`}>This is mine</Link>
        )}
        emptyAction={<Link className="btn btn-primary" to="/found/new">Report a found item</Link>}
      />
    </>
  );
}
