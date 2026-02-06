import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Alert, AlertDescription } from "../ui/alert";
import { CheckCircle, AlertCircle } from "lucide-react";
import StepForm from "../forms/StepForm";
import type { FormData, TramiteFormProps } from "../../interfaces";
import { useTramites } from "../../hooks/useTramites";

const TramiteForm: React.FC<TramiteFormProps> = ({ tramite, onBack }) => {
  const navigate = useNavigate();
  const { submitTramite } = useTramites();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitResult, setSubmitResult] = useState<{
    success: boolean;
    message: string;
    trackingNumber?: string;
  } | null>(null);

  const handleSubmit = async (formData: FormData) => {
    try {
      const result = await submitTramite(tramite.id, formData);

      setSubmitResult({
        ...result,
        trackingNumber: result.success
          ? `TL-${Date.now().toString().slice(-8)}`
          : undefined,
      });
      setIsSubmitted(true);
    } catch (error) {
      setSubmitResult({
        success: false,
        message: "Error inesperado al enviar el trámite",
      });
      setIsSubmitted(true);
    }
  };

  const handleCancel = () => {
    if (
      window.confirm(
        "¿Está seguro que desea cancelar? Se perderá todo el progreso."
      )
    ) {
      onBack?.();
    }
  };

  const handleNewTramite = () => {
    setIsSubmitted(false);
    setSubmitResult(null);
    navigate("/");
  };

  if (isSubmitted && submitResult) {
    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <Card>
          <CardHeader className="text-center">
            <div className="mx-auto mb-4">
              {submitResult.success ? (
                <CheckCircle className="h-16 w-16 text-green-600" />
              ) : (
                <AlertCircle className="h-16 w-16 text-red-600" />
              )}
            </div>
            <CardTitle className="text-2xl">
              {submitResult.success
                ? "¡Trámite Enviado Exitosamente!"
                : "Error al Enviar Trámite"}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <Alert variant={submitResult.success ? "default" : "destructive"}>
              <AlertDescription className="text-center">
                {submitResult.message}
              </AlertDescription>
            </Alert>

            {submitResult.success && submitResult.trackingNumber && (
              <div className="text-center space-y-4">
                <div className="p-4 bg-muted rounded-lg">
                  <p className="text-sm text-muted-foreground mb-2">
                    Número de seguimiento:
                  </p>
                  <p className="text-2xl font-mono font-bold">
                    {submitResult.trackingNumber}
                  </p>
                </div>

                <div className="text-sm text-muted-foreground space-y-2">
                  <p>
                    • Guarde este número para consultar el estado de su trámite
                  </p>
                  <p>• Recibirá una confirmación por correo electrónico</p>
                  <p>• El tiempo de respuesta es de 5-10 días hábiles</p>
                </div>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button onClick={handleNewTramite}>Realizar Otro Trámite</Button>
              <Button variant="outline" onClick={() => navigate("/")}>
                Volver al Inicio
              </Button>
              {submitResult.success && (
                <Button
                  variant="outline"
                  onClick={() => navigate("/seguimiento")}
                >
                  Consultar Estado
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <StepForm
      tramite={tramite}
      onSubmit={handleSubmit}
      onCancel={handleCancel}
    />
  );
};

export default TramiteForm;
