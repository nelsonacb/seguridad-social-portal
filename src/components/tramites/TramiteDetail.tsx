import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import {
  FileText,
  Clock,
  Users,
  Shield,
  AlertCircle,
  CheckCircle,
} from "lucide-react";
import { Alert, AlertDescription } from "../ui/alert";
import type { TramiteDetailProps } from "../../interfaces";
import { getFieldTypeLabel } from "@/utils";
import { AditionalInfo } from "./AditionalInfo";

const TramiteDetail: React.FC<TramiteDetailProps> = ({ tramite }) => {
  const getCategoryIcon = () => {
    switch (tramite.categoria) {
      case "emplantillamiento":
        return <Shield className="h-5 w-5" />;
      case "autorizacion":
        return <Users className="h-5 w-5" />;
      case "pension":
        return <FileText className="h-5 w-5" />;
      default:
        return <FileText className="h-5 w-5" />;
    }
  };

  const getCategoryLabel = () => {
    switch (tramite.categoria) {
      case "emplantillamiento":
        return "Emplantillamiento";
      case "autorizacion":
        return "Autorización";
      case "pension":
        return "Pensión";
      default:
        return "Trámite";
    }
  };

  const estimatedTime = Math.ceil(tramite.campos.length / 3) * 5;
  const stepGroups = tramite.campos.reduce((acc, campo) => {
    if (!acc[campo.step]) {
      acc[campo.step] = [];
    }
    acc[campo.step].push(campo);
    return acc;
  }, {} as Record<number, typeof tramite.campos>);

  return (
    <div className="space-y-6">
      {/* Header del trámite */}
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="flex items-center gap-1">
                  {getCategoryIcon()}
                  {getCategoryLabel()}
                </Badge>
                {!tramite.requiereAuth && (
                  <Badge variant="outline">Acceso público</Badge>
                )}
              </div>
              <CardTitle className="text-2xl">{tramite.titulo}</CardTitle>
              <CardDescription className="text-base">
                {tramite.descripcion}
              </CardDescription>
            </div>
            <div className="text-right space-y-1">
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" />
                Tiempo estimado: ~{estimatedTime} min
              </div>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <FileText className="h-4 w-4" />
                {tramite.campos.length} campos
              </div>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Información importante */}
      {!tramite.requiereAuth && (
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            Este trámite no requiere autenticación. Puede ser completado por
            cualquier persona autorizada.
          </AlertDescription>
        </Alert>
      )}

      {/* Documentos requeridos */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Documentos Requeridos
          </CardTitle>
          <CardDescription>
            Los siguientes documentos son necesarios para completar este trámite
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {tramite.documentosRequeridos.map((documento, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg"
              >
                <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium">{documento}</p>
                  <p className="text-sm text-muted-foreground">
                    Formato requerido: PDF, DOC, DOCX • Tamaño máximo: 5MB
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Campos por paso */}
      <Card>
        <CardHeader>
          <CardTitle>Información Requerida por Pasos</CardTitle>
          <CardDescription>
            Detalles de la información que deberá proporcionar en cada paso del
            formulario
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {Object.entries(stepGroups).map(([step, campos]) => (
              <div key={step}>
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-medium">
                    {step}
                  </div>
                  <h3 className="text-lg font-semibold">
                    Paso {step} - {campos.length} campos
                  </h3>
                </div>

                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Campo</TableHead>
                      <TableHead>Tipo</TableHead>
                      <TableHead>Requerido</TableHead>
                      <TableHead>Opciones</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {campos.map((campo) => (
                      <TableRow key={campo.id}>
                        <TableCell className="font-medium">
                          {campo.nombre}
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">
                            {getFieldTypeLabel(campo.tipo)}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {campo.obligatorio ? (
                            <Badge variant="destructive" className="text-xs">
                              Obligatorio
                            </Badge>
                          ) : (
                            <Badge variant="secondary" className="text-xs">
                              Opcional
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {campo.opciones ? (
                            <div className="space-y-1">
                              {campo.opciones.slice(0, 2).map((opcion, idx) => (
                                <div key={idx}>• {opcion}</div>
                              ))}
                              {campo.opciones.length > 2 && (
                                <div>
                                  • Y {campo.opciones.length - 2} más...
                                </div>
                              )}
                            </div>
                          ) : (
                            "-"
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>

                {step !== Object.keys(stepGroups).length.toString() && (
                  <Separator className="mt-6" />
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Información adicional */}
      <AditionalInfo />
    </div>
  );
};

export default TramiteDetail;
