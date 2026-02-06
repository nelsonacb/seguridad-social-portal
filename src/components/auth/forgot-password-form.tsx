import React, { useState } from "react";
import { Link } from "react-router-dom";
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
  forgotPasswordSchema,
  type ForgotPasswordFormData,
} from "../../validations/auth";

const ForgotPasswordForm: React.FC = () => {
  const { forgotPassword } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = async (data: ForgotPasswordFormData) => {
    try {
      setError(null);
      setIsLoading(true);

      const success = await forgotPassword(data.email);

      if (success) {
        setIsSubmitted(true);
        setSubmittedEmail(data.email);
      } else {
        setError(
          "No se pudo procesar la solicitud. Por favor, intenta nuevamente."
        );
      }
    } catch (err) {
      setError("Ocurrió un error. Por favor, intenta nuevamente.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  if (isSubmitted) {
    return (
      <AuthCard
        title="Correo Enviado"
        description="Revisa tu bandeja de entrada para continuar"
      >
        <div className="text-center space-y-4">
          <CheckCircle className="h-16 w-16 text-green-500 mx-auto" />

          <div className="space-y-2">
            <p>
              Hemos enviado un correo electrónico a{" "}
              <strong>{submittedEmail}</strong> con instrucciones para
              restablecer tu contraseña.
            </p>
            <p className="text-sm text-muted-foreground">
              Si no recibes el correo en unos minutos, revisa tu carpeta de spam
              o solicita un nuevo correo.
            </p>
          </div>

          <div className="pt-4 space-y-2">
            <Button asChild className="w-full">
              <Link to="/auth/login">Volver a Iniciar Sesión</Link>
            </Button>
            <Button
              variant="outline"
              className="w-full"
              onClick={() => setIsSubmitted(false)}
            >
              Intentar con otro correo
            </Button>
          </div>
        </div>
      </AuthCard>
    );
  }

  return (
    <AuthCard
      title="Recuperar contraseña"
      description="Ingresa tu correo electrónico para recibir instrucciones"
      footer={
        <div className="text-center text-sm">
          ¿Recordaste tu contraseña?{" "}
          <Link to="/auth/login" className="text-primary hover:underline">
            Volver a Iniciar sesión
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
          />
          {errors.email && (
            <p className="text-sm text-destructive">{errors.email.message}</p>
          )}
        </div>

        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Enviando...
            </>
          ) : (
            "Enviar instrucciones"
          )}
        </Button>
      </form>
    </AuthCard>
  );
};

export default ForgotPasswordForm;
