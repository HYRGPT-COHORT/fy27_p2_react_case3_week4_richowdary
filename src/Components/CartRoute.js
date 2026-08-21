import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from './AuthContext';
 
function ProtectedRoute() {
  const { currentUser } = useAuth();
  const location = useLocation();
 
  if (!currentUser) {
    return (
      <Navigate
        to="/login"
        replace
        state={{
          from: location,
          reason: 'Please log in to access your cart, checkout, or orders.',
        }}
      />
    );
  }
 
  return <Outlet />;
}
 
export default ProtectedRoute;