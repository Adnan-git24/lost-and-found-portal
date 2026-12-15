import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import Logo from '../components/Logo.jsx';

export default function NotFound() {
  const { user, isAdmin } = useAuth();
  return (
    <div className="not-found">
      <Logo />
      <h1>This page doesn't exist</h1>
      <p>The link may be broken, or the page may have moved.</p>
      <Link className="btn btn-primary" to={user ? (isAdmin ? '/admin' : '/dashboard') : '/'}>
        {user ? 'Back to dashboard' : 'Back to home'}
      </Link>
    </div>
  );
}
