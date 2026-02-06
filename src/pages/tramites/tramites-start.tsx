import { Card, CardContent } from "../../components/ui/card";

export const TramitesStart: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  return (
    <Card>
      <CardContent className="text-center py-8">
        <h3 className="text-xl font-semibold mb-2">¿Listo para comenzar?</h3>
        <p className="text-muted-foreground mb-6">
          Una vez que inicie el trámite, será guiado paso a paso para completar
          toda la información requerida.
        </p>
        {children}
      </CardContent>
    </Card>
  );
};
