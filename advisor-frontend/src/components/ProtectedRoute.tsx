import { useAuth } from '../contexts/AuthContext';
import { Navigate } from 'react-router-dom';
import Skeleton from '../components/ui/Skeleton';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F8F8F5] dark:bg-[#121212] flex items-center justify-center">
        <div className="w-full max-w-md p-8">
          <Skeleton variant="card" className="h-32" />
          <div className="mt-6 space-y-4">
            <Skeleton variant="text" />
            <Skeleton variant="text" className="w-3/4" />
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/signin" replace />;
  }

  return <>{children}</>;
}
