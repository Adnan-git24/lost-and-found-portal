import { Route, Routes } from 'react-router-dom';
import PublicLayout from './components/PublicLayout.jsx';
import AppShell from './components/AppShell.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

import Landing from './pages/Landing.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Dashboard from './pages/Dashboard.jsx';
import ReportLost from './pages/ReportLost.jsx';
import ReportFound from './pages/ReportFound.jsx';
import LostItems from './pages/LostItems.jsx';
import FoundItems from './pages/FoundItems.jsx';
import Matches from './pages/Matches.jsx';
import ClaimForm from './pages/ClaimForm.jsx';
import Claims from './pages/Claims.jsx';
import NotFound from './pages/NotFound.jsx';

import AdminOverview from './pages/admin/AdminOverview.jsx';
import AdminClaims from './pages/admin/AdminClaims.jsx';
import AdminLost from './pages/admin/AdminLost.jsx';
import AdminFound from './pages/admin/AdminFound.jsx';
import AdminUsers from './pages/admin/AdminUsers.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      <Route
        element={
          <ProtectedRoute>
            <AppShell variant="user" />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/lost" element={<LostItems />} />
        <Route path="/lost/new" element={<ReportLost />} />
        <Route path="/found" element={<FoundItems />} />
        <Route path="/found/new" element={<ReportFound />} />
        <Route path="/matches" element={<Matches />} />
        <Route path="/claims" element={<Claims />} />
        <Route path="/claims/new" element={<ClaimForm />} />
      </Route>

      <Route
        element={
          <ProtectedRoute role="ADMIN">
            <AppShell variant="admin" />
          </ProtectedRoute>
        }
      >
        <Route path="/admin" element={<AdminOverview />} />
        <Route path="/admin/claims" element={<AdminClaims />} />
        <Route path="/admin/lost" element={<AdminLost />} />
        <Route path="/admin/found" element={<AdminFound />} />
        <Route path="/admin/users" element={<AdminUsers />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
