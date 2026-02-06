import { Navigate } from "react-router-dom";
import { useAuth } from "../../hooks/use-auth";
import type { AuthViewProps } from "@/interfaces";

const AuthViewPage = ({ children }: AuthViewProps) => {
  const { isAuthenticated } = useAuth();

  // Redirigir si ya está autenticado
  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="flex flex-col items-center justify-center">
        <div className="mb-8 text-center">
          <div className="flex items-center justify-center mb-4">
            <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">
                TL
              </span>
            </div>
          </div>
          <h1 className="text-3xl font-bold">Trámites en línea</h1>
          <p className="text-muted-foreground">
            Portal oficial para la gestión electrónica de trámites
          </p>
        </div>

        {children}
      </div>
    </div>
  );
};

export default AuthViewPage;
