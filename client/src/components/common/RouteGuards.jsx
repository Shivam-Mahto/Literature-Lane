import { Navigate, Outlet } from "react-router";
import { useAuth } from "../../context/AuthContext";

// Only allows logged-in users (redirects guests to /login)
export function ProtectedRoute() {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
}

// Only allows logged-out users (redirects logged-in users to /browse)
export function GuestRoute() {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <Navigate to="/browse" replace /> : <Outlet />;
}
