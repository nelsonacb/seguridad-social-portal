import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

export const AditionalInfo = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Información Importante</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="space-y-2">
            <h4 className="font-medium">Antes de comenzar:</h4>
            <ul className="space-y-1 text-muted-foreground">
              <li>• Tenga todos los documentos digitalizados</li>
              <li>• Verifique que los archivos estén en formato PDF</li>
              <li>• Asegúrese de tener una conexión estable a internet</li>
              <li>• Guarde su progreso frecuentemente</li>
            </ul>
          </div>
          <div className="space-y-2">
            <h4 className="font-medium">Después del envío:</h4>
            <ul className="space-y-1 text-muted-foreground">
              <li>• Recibirá un número de seguimiento</li>
              <li>• Se enviará confirmación por correo electrónico</li>
              <li>• Podrá consultar el estado del trámite</li>
              <li>• El tiempo de respuesta es de 5-10 días hábiles</li>
            </ul>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
