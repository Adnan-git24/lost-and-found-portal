import { Link, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import Logo from './Logo.jsx';

export default function PublicLayout() {
  const { user, isAdmin } = useAuth();
  return (
    <div className="public">
      <header className="public-header">
        <div className="public-header-inner">
          <Link to="/" aria-label="Lost & Found home"><Logo /></Link>
          <nav className="public-nav" aria-label="Main">
            {user ? (
              <Link className="btn btn-primary btn-sm" to={isAdmin ? '/admin' : '/dashboard'}>Open dashboard</Link>
            ) : (
              <>
                <Link className="btn btn-ghost btn-sm" to="/login">Sign in</Link>
                <Link className="btn btn-primary btn-sm" to="/register">Create account</Link>
              </>
            )}
          </nav>
        </div>
      </header>
      <main className="public-main">
        <Outlet />
      </main>
      <footer className="public-footer">
        <div className="public-header-inner">
          <span>Lost &amp; Found Portal</span>
          <span>Report it. Match it. Claim it.</span>
        </div>
      </footer>
    </div>
  );
}
