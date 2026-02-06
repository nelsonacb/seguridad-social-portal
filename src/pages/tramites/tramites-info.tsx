import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";
import { FileText, Play } from "lucide-react";
import TramiteDetail from "../../components/tramites/TramiteDetail";
import { useTramites } from "../../hooks/useTramites";
import { useParams, useNavigate } from "react-router-dom";
import { TramitesStart } from "./tramites-start";

const TramiteInfo = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getTramiteById } = useTramites();
  const tramite = id ? getTramiteById(id) : undefined;

  if (!tramite) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card>
          <CardContent className="text-center py-12">
            <FileText className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
            <h2 className="text-2xl font-semibold mb-2">
              Trámite no encontrado
            </h2>
            <p className="text-muted-foreground mb-6">
              El trámite que busca no existe o no está disponible.
            </p>
            <Button onClick={() => navigate("/")}>Volver al Inicio</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="space-y-6">
        <TramiteDetail tramite={tramite} />

        {/* Botón para iniciar trámite */}
        <TramitesStart>
          {" "}
          <Button size="lg">
            <span className="flex items-center">
              <Play className="h-5 w-5 mr-2" />
              Iniciar Trámite
            </span>
          </Button>
        </TramitesStart>
      </div>
    </div>
  );
};

export default TramiteInfo;
