import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

export const AditionalInfo = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm">Información Importante</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="text-xs text-muted-foreground space-y-2">
          <p>• Todos los documentos deben estar en formato PDF</p>
          <p>• Tamaño máximo por archivo: 5MB</p>
          <p>• Los campos marcados con * son obligatorios</p>
          <p>• Guarde su progreso frecuentemente</p>
        </div>
      </CardContent>
    </Card>
  );
};
