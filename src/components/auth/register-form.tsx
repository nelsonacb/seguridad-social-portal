import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { ArrowLeft, FileText, Play } from "lucide-react";
import { Alert, AlertDescription } from "../ui/alert";
import TramiteDetail from "../tramites/TramiteDetail";
import TramiteForm from "../tramites/TramiteForm";
import { tramites } from "../../data/tramites";

const RegisterForm: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("form");

  const handleStartTramite = () => {
    setActiveTab("form");
  };

  const handleBackToDetails = () => {
    setActiveTab("details");
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <Button variant="outline" size="sm" onClick={() => navigate("/")}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Volver
        </Button>
        <div>
          <h1 className="text-3xl font-bold">{tramites[0].titulo}</h1>
          <p className="text-muted-foreground">Gestión de trámites en línea</p>
        </div>
      </div>

      {/* Advertencia de autenticación */}
      {tramites[0].requiereAuth && (
        <Alert className="mb-6">
          <AlertDescription>
            Este trámite requiere autenticación. Asegúrese de tener sus
            credenciales válidas antes de continuar.
          </AlertDescription>
        </Alert>
      )}

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="form" className="flex items-center gap-2">
            <Play className="h-4 w-4" />
            Realizar Trámite
          </TabsTrigger>
          <TabsTrigger value="details" className="flex items-center gap-2">
            <FileText className="h-4 w-4" />
            Información del Trámite
          </TabsTrigger>
        </TabsList>

        <TabsContent value="details" className="mt-6">
          <div className="space-y-6">
            <TramiteDetail tramite={tramites[0]} />

            {/* Botón para iniciar trámite */}
            <Card>
              <CardContent className="text-center py-8">
                <h3 className="text-xl font-semibold mb-2">
                  ¿Listo para comenzar?
                </h3>
                <p className="text-muted-foreground mb-6">
                  Una vez que inicie el trámite, será guiado paso a paso para
                  completar toda la información requerida.
                </p>
                <Button size="lg" onClick={handleStartTramite}>
                  <Play className="h-5 w-5 mr-2" />
                  Iniciar Trámite
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="form" className="mt-6">
          <TramiteForm tramite={tramites[0]} onBack={handleBackToDetails} />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default RegisterForm;
