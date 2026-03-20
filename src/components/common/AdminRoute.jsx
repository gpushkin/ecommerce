import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';

export default function AdminRoute({ children }) {
  const { user, token } = useSelector(state => state.auth);

  if (!token) return <Navigate to="/login"/>;
  if (user?.role !== 'admin') return <Navigate to="/"/>;

  return children;
}