import type React from "react";
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Alert, AlertDescription } from "../ui/alert";
import { AlertCircle, Loader2 } from "lucide-react";
import AuthCard from "./auth-card";
import { useAuthStore } from "../../store/auth-store";
import { loginSchema, type LoginFormData } from "../../validations/auth";

const LoginForm: React.FC = () => {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);
  const { isAuthenticated } = useAuthStore();
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
  });

  useEffect(() => {
    if (isAuthenticated) {
      const redirectPath = localStorage.getItem("redirectPath") || "/";
      localStorage.removeItem("redirectPath");
      navigate(redirectPath);
    }
  }, [isAuthenticated, navigate]);

  const onSubmit = async (data: LoginFormData) => {
    // Limpiar error previo
    setError(null);
    setIsLoading(true);

    try {
      // Timeout para evitar que se quede cargando indefinidamente
      const timeoutPromise = new Promise((_, reject) => {
        setTimeout(
          () =>
            reject(
              new Error(
                "Tiempo de espera agotado. Verifica tu conexión a internet."
              )
            ),
          30000
        );
      });

      const loginPromise = login(data.email, data.password);

      await Promise.race([loginPromise, timeoutPromise]);

      // Si llegamos aquí, el login fue exitoso
      const redirectPath = localStorage.getItem("redirectPath") || "/";
      localStorage.removeItem("redirectPath");
      navigate(redirectPath);
    } catch (error: any) {
      console.error("Login error:", error);

      // Manejo específico de diferentes tipos de errores
      let errorMessage =
        "Ha ocurrido un error inesperado. Por favor, intenta de nuevo.";

      if (error.message) {
        if (
          error.message.includes("CORS") ||
          error.message.includes("Network Error")
        ) {
          errorMessage =
            "Error de conexión. Verifica tu conexión a internet y que el servidor esté disponible.";
        } else if (error.message.includes("Tiempo de espera")) {
          errorMessage = error.message;
        } else if (
          error.message.includes("Credenciales inválidas") ||
          error.message.includes("Invalid")
        ) {
          errorMessage =
            "Credenciales inválidas. Por favor, verifica tu correo y contraseña.";
        } else if (
          error.message.includes("servidor") ||
          error.message.includes("500")
        ) {
          errorMessage =
            "Error en el servidor. Por favor, contacta con el administrador.";
        } else {
          errorMessage = error.message;
        }
      }

      setError(errorMessage);
    } finally {
      // Asegurar que siempre se resetee el loading
      setIsLoading(false);
    }
  };

  return (
    <AuthCard
      title="Iniciar sesión"
      description="Ingresa tus credenciales para acceder a tu cuenta"
      footer={
        <div className="text-center text-sm">
          ¿No tienes una cuenta?{" "}
          <Link to="/auth/register" className="text-primary hover:underline">
            Regístrate
          </Link>
        </div>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <div className="space-y-2">
          <Label htmlFor="email">Correo electrónico</Label>
          <Input
            id="email"
            type="email"
            placeholder="tu@ejemplo.com"
            {...register("email")}
            className={errors.email ? "border-destructive" : ""}
            disabled={isLoading}
          />
          {errors.email && (
            <p className="text-sm text-destructive">{errors.email.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="password">Contraseña</Label>
            <Link
              to="/auth/forgot-password"
              className="text-sm text-primary hover:underline"
            >
              ¿Olvidaste tu contraseña?
            </Link>
          </div>
          <Input
            id="password"
            type="password"
            placeholder="••••••••"
            {...register("password")}
            className={errors.password ? "border-destructive" : ""}
            disabled={isLoading}
          />
          {errors.password && (
            <p className="text-sm text-destructive">
              {errors.password.message}
            </p>
          )}
        </div>

        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Iniciando sesión...
            </>
          ) : (
            "Iniciar sesión"
          )}
        </Button>
      </form>
    </AuthCard>
  );
};

export default LoginForm;
