import { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  ClipboardCheck, GitCompareArrows, LayoutDashboard, LogOut, Menu, PackageCheck,
  PackagePlus, PackageSearch, Users, X, FilePlus2,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import Logo from './Logo.jsx';

const USER_NAV = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/lost/new', label: 'Report lost item', icon: FilePlus2 },
  { to: '/found/new', label: 'Report found item', icon: PackagePlus },
  { to: '/lost', label: 'Lost items', icon: PackageSearch, end: true },
  { to: '/found', label: 'Found items', icon: PackageCheck, end: true },
  { to: '/matches', label: 'Find matches', icon: GitCompareArrows },
  { to: '/claims', label: 'Claims', icon: ClipboardCheck },
];

const ADMIN_NAV = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/admin/claims', label: 'Claims', icon: ClipboardCheck },
  { to: '/admin/lost', label: 'Lost items', icon: PackageSearch },
  { to: '/admin/found', label: 'Found items', icon: PackageCheck },
  { to: '/admin/users', label: 'Users', icon: Users },
];

export default function AppShell({ variant = 'user' }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const nav = variant === 'admin' ? ADMIN_NAV : USER_NAV;

  useEffect(() => setOpen(false), [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="shell">
      <aside className={`sidebar${open ? ' is-open' : ''}`} aria-label="Sidebar">
        <div className="sidebar-brand">
          <Logo />
          <button type="button" className="icon-btn sidebar-close" onClick={() => setOpen(false)} aria-label="Close menu">
            <X size={20} />
          </button>
        </div>
        {variant === 'admin' && <p className="sidebar-role">Administration</p>}
        <nav className="sidebar-nav">
          {nav.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}>
              <Icon size={18} aria-hidden="true" />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-foot">
          <div className="sidebar-user">
            <span className="avatar" aria-hidden="true">{(user?.name || '?').charAt(0).toUpperCase()}</span>
            <div>
              <strong>{user?.name}</strong>
              <span>{user?.email}</span>
            </div>
          </div>
          <button type="button" className="nav-link nav-logout" onClick={handleLogout}>
            <LogOut size={18} aria-hidden="true" />
            Sign out
          </button>
        </div>
      </aside>
      {open && <div className="scrim" onClick={() => setOpen(false)} />}

      <div className="shell-main">
        <div className="topbar">
          <button type="button" className="icon-btn" onClick={() => setOpen(true)} aria-label="Open menu">
            <Menu size={22} />
          </button>
          <Logo />
        </div>
        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
