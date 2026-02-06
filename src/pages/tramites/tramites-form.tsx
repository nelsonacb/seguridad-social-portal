import { TabsContent } from "../../components/ui/tabs";
import TramiteForm from "../../components/tramites/TramiteForm";
import { useTramites } from "../../hooks/useTramites";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "../../components/ui/button";
import { FileText } from "lucide-react";
import { useParams, useNavigate } from "react-router-dom";

const TramiteFormShow = () => {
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
    <TabsContent value="form" className="mt-6">
      <TramiteForm tramite={tramite} />
    </TabsContent>
  );
};

export default TramiteFormShow;
