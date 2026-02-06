import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Alert, AlertDescription } from "../ui/alert";
import { AlertCircle, Loader2, CheckCircle } from "lucide-react";
import AuthCard from "./auth-card";
import { useAuth } from "../../hooks/use-auth";
import {
  resetPasswordSchema,
  type ResetPasswordFormData,
} from "../../validations/auth";

const ResetPasswordForm: React.FC = () => {
  const { token } = useParams<{ token: string }>();
  const { resetPassword } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (data: ResetPasswordFormData) => {
    if (!token) {
      setError(
        "Token inválido. Por favor, solicita un nuevo enlace de restablecimiento."
      );
      return;
    }

    try {
      setError(null);
      setIsLoading(true);

      const success = await resetPassword(token, data.password);

      if (success) {
        setIsSuccess(true);
      } else {
        setError(
          "No se pudo restablecer la contraseña. El enlace puede haber expirado."
        );
      }
    } catch (err) {
      setError("Ocurrió un error. Por favor, intenta nuevamente.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  if (isSuccess) {
    return (
      <AuthCard
        title="¡Contraseña Restablecida!"
        description="Tu contraseña ha sido actualizada correctamente"
      >
        <div className="text-center space-y-4">
          <CheckCircle className="h-16 w-16 text-green-500 mx-auto" />

          <p>Ya puedes iniciar sesión con tu nueva contraseña.</p>

          <Button asChild className="w-full">
            <Link to="/auth/login">Iniciar Sesión</Link>
          </Button>
        </div>
      </AuthCard>
    );
  }

  return (
    <AuthCard
      title="Restablecer Contraseña"
      description="Crea una nueva contraseña para tu cuenta"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {!token && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Token inválido. Por favor, solicita un nuevo enlace de
              restablecimiento.
            </AlertDescription>
          </Alert>
        )}

        <div className="space-y-2">
          <Label htmlFor="password">Nueva Contraseña</Label>
          <Input
            id="password"
            type="password"
            placeholder="••••••••"
            {...register("password")}
            className={errors.password ? "border-destructive" : ""}
          />
          {errors.password && (
            <p className="text-sm text-destructive">
              {errors.password.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="confirmPassword">Confirmar Contraseña</Label>
          <Input
            id="confirmPassword"
            type="password"
            placeholder="••••••••"
            {...register("confirmPassword")}
            className={errors.confirmPassword ? "border-destructive" : ""}
          />
          {errors.confirmPassword && (
            <p className="text-sm text-destructive">
              {errors.confirmPassword.message}
            </p>
          )}
        </div>

        <Button type="submit" className="w-full" disabled={isLoading || !token}>
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Actualizando...
            </>
          ) : (
            "Restablecer Contraseña"
          )}
        </Button>

        <div className="text-center text-sm">
          <Link to="/auth/login" className="text-primary hover:underline">
            Volver a Iniciar Sesión
          </Link>
        </div>
      </form>
    </AuthCard>
  );
};

export default ResetPasswordForm;
