import { Navigate, Outlet } from "react-router-dom";
import { useAuthStore } from "../../store/auth-store";

const ProtectedRoute = () => {
  const { isAuthenticated } = useAuthStore();

  if (!isAuthenticated) {
    localStorage.setItem("redirectPath", window.location.pathname);
    return <Navigate to="/auth/login" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
