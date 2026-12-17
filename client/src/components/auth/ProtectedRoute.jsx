import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { FullPageLoader } from '../common/LoadingSpinner';
import { ShieldX } from 'lucide-react';

export default function ProtectedRoute({ children, allowedRoles = [], redirectTo }) {
  const { user, role, loading, isAuthenticated } = useAuth();
  const location = useLocation();

  // Show loading spinner while auth state is being determined
  if (loading) {
    return <FullPageLoader text="Checking authentication..." />;
  }

  // Not authenticated → redirect to login
  if (!isAuthenticated || !user) {
    return <Navigate to={redirectTo || '/auth/login'} state={{ from: location }} replace />;
  }

  // Authenticated but role not allowed
  if (allowedRoles.length > 0 && !allowedRoles.includes(role)) {
    // Redirect to the appropriate dashboard for the user's actual role
    const roleDashboard = {
      patient: '/patient',
      doctor: '/doctor',
      admin: '/admin',
    };

    const correctDashboard = roleDashboard[role];

    if (correctDashboard) {
      return <Navigate to={correctDashboard} replace />;
    }

    // Unknown role — show access denied
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
        <div className="text-center max-w-md">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-red-100">
            <ShieldX className="h-10 w-10 text-red-500" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Access Denied</h1>
          <p className="text-gray-600 mb-6">
            You don&apos;t have permission to access this page. Please contact your administrator if
            you believe this is an error.
          </p>
          <a
            href="/"
            className="btn-primary inline-flex items-center gap-2"
          >
            Go to Home
          </a>
        </div>
      </div>
    );
  }

  return children;
}
