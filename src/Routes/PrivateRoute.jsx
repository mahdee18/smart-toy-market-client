import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../Providers/AuthProvider";

export default function PrivateRoute({ children }) {
  const location = useLocation();
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20">
        <div className="relative mb-5 h-12 w-12">
          <div className="absolute inset-0 rounded-full border-2 border-indigo-200 dark:border-indigo-900" />
          <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-indigo-600 dark:border-t-indigo-400" />
        </div>
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
          Verifying your session…
        </p>
      </div>
    );
  }

  if (user) return children;

  return <Navigate to="/login" state={{ from: location }} replace />;
}