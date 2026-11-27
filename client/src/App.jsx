import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { LoaderCircle } from 'lucide-react';
import { loadCurrentUser } from './features/auth/authSlice';
import { safeAuthDestination } from './utils/doctorBooking';
import DashboardLayout from './components/DashboardLayout';
import HomePage from './pages/HomePage';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';
import ProfilePage from './pages/ProfilePage';
import BookPage from './pages/BookPage';
import AppointmentsPage from './pages/AppointmentsPage';
import ServicesPage from './pages/ServicesPage';
import DoctorsPage from './pages/DoctorsPage';
import NotFoundPage from './pages/NotFoundPage';

function PageLoader() { return <div className="min-h-screen flex flex-col items-center justify-center gap-3 text-brand-700"><LoaderCircle className="animate-spin" size={34} /><p className="text-sm font-semibold">Preparing your patient portal...</p></div>; }
function Protected({ children }) {
  const { token, user, status } = useSelector((state) => state.auth);
  const location = useLocation();
  const signInPath = `/login?${new URLSearchParams({ next: location.pathname + location.search })}`;
  if (!token) return <Navigate to={signInPath} replace />;
  if (!user && (status === 'idle' || status === 'loading')) return <PageLoader />;
  if (!user) return <Navigate to={signInPath} replace />;
  return children;
}
function Guest({ children }) {
  const { token, user, status } = useSelector((state) => state.auth);
  const location = useLocation();
  const destination = safeAuthDestination(new URLSearchParams(location.search).get('next'));
  if (token && !user && (status === 'idle' || status === 'loading')) return <PageLoader />;
  return token && user ? <Navigate to={destination} replace /> : children;
}
export default function App() {
  const dispatch = useDispatch(); const token = useSelector((state) => state.auth.token);
  useEffect(() => { if (token) dispatch(loadCurrentUser()); }, [dispatch, token]);
  return <Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/doctors" element={<DoctorsPage standalone />} />
    <Route path="/login" element={<Guest><AuthPage key="login" mode="login" /></Guest>} />
    <Route path="/signup" element={<Guest><AuthPage key="signup" mode="signup" /></Guest>} />
    <Route element={<Protected><DashboardLayout /></Protected>}>
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="/book" element={<BookPage />} />
      <Route path="/appointments" element={<AppointmentsPage />} />
      <Route path="/services" element={<ServicesPage />} />
      <Route path="/dashboard/doctors" element={<DoctorsPage />} />
    </Route>
    <Route path="*" element={<NotFoundPage />} />
  </Routes>;
}
