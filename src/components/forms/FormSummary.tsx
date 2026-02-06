import type React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Label } from "../ui/label";
import { Checkbox } from "../ui/checkbox";
import { Separator } from "../ui/separator";
import type { FormSummaryProps } from "@/interfaces";

const FormSummary: React.FC<FormSummaryProps> = ({
  form,
  step,
  title,
  isActive,
}) => {
  const {
    watch,
    setValue,
    formState: { errors },
  } = form;
  const formData = watch();

  if (!isActive) return null;

  const renderSummaryField = (label: string, value: any, isFile = false) => {
    if (!value || (Array.isArray(value) && value.length === 0)) return null;

    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 py-2">
        <Label className="font-medium text-muted-foreground">{label}:</Label>
        <div className="md:col-span-2">
          {isFile ? (
            <span className="text-sm bg-muted px-2 py-1 rounded">
              📎{" "}
              {Array.isArray(value)
                ? value[0]?.name || "Archivo adjunto"
                : "Archivo adjunto"}
            </span>
          ) : (
            <span className="text-sm">{value}</span>
          )}
        </div>
      </div>
    );
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-medium">
            {step}
          </span>
          {title}
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Revise cuidadosamente todos los datos antes de enviar la solicitud
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Sección 1: Datos de la entidad */}
        <div>
          <h3 className="text-lg font-semibold mb-4">
            Sección 1: Datos de la entidad
          </h3>
          <div className="space-y-1 border rounded-lg p-4 bg-muted/30">
            {renderSummaryField("Código REEUP", formData.codigoREEUP)}

            {/* Mostrar datos según el tipo de entidad seleccionado */}
            {formData.tipoEntidad === "Propios" ? (
              <>
                {renderSummaryField("Descripción", formData.descripcionDUINE)}
                {renderSummaryField("Dirección", formData.direccionDUINE)}
                {renderSummaryField("Siglas", formData.siglasDUINE)}
                {renderSummaryField("Provincia", formData.provinciaDUINE)}
                {renderSummaryField("Municipio", formData.municipioDUINE)}
                {renderSummaryField(
                  "Forma organizativa",
                  formData.formaOrganizativaDUINE
                )}
              </>
            ) : (
              <>
                {renderSummaryField("Descripción", formData.descripcionPropia)}
                {renderSummaryField("Dirección", formData.direccionPropia)}
                {renderSummaryField("Siglas", formData.siglasPropia)}
                {renderSummaryField("Provincia", formData.provinciaPropia)}
                {renderSummaryField("Municipio", formData.municipioPropio)}
                {renderSummaryField(
                  "Forma organizativa",
                  formData.formaOrganizativaPropia
                )}
              </>
            )}

            {renderSummaryField("Tipo de entidad", formData.tipoEntidad)}
            {renderSummaryField(
              "Teléfono",
              formData.telefono ? `+53 ${formData.telefono}` : null
            )}
            {renderSummaryField(
              "Correo electrónico",
              formData.correoElectronico
            )}
            {renderSummaryField(
              "Motivo de actualización",
              formData.motivoActualizacion
            )}
            {renderSummaryField(
              "Resolución de creación",
              formData.resolucionCreacion,
              true
            )}
          </div>
        </div>

        <Separator />

        {/* Sección 2: Datos del responsable */}
        <div>
          <h3 className="text-lg font-semibold mb-4">
            Sección 2: Datos del responsable de la entidad
          </h3>
          <div className="space-y-1 border rounded-lg p-4 bg-muted/30">
            {renderSummaryField(
              "Número de identidad permanente",
              formData.responsableCI
            )}
            {renderSummaryField(
              "Nombres y apellidos",
              formData.responsableNombres
            )}
            {renderSummaryField(
              "Dirección particular",
              formData.responsableDireccion
            )}
            {renderSummaryField("Firma autógrafa", formData.responsableFirma)}
            {renderSummaryField("Teléfono", formData.responsableTelefono)}
            {renderSummaryField(
              "Correo electrónico",
              formData.responsableCorreo
            )}
            {renderSummaryField("Cargo", formData.responsableCargo)}
            {renderSummaryField(
              "Nombramiento",
              formData.nombramientoResponsable,
              true
            )}
          </div>
        </div>

        <Separator />

        {/* Checkbox de confirmación */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <Checkbox
              id="confirmacionDatos"
              checked={formData.confirmacionDatos || false}
              onCheckedChange={(checked) =>
                setValue("confirmacionDatos", checked as boolean)
              }
              className="mt-1"
            />
            <div className="flex-1">
              <Label
                htmlFor="confirmacionDatos"
                className="text-sm font-medium leading-relaxed cursor-pointer"
              >
                Confirmo que los datos son correctos y autorizo el procesamiento
                de esta solicitud.
                <span className="text-destructive ml-1">*</span>
              </Label>
              <p className="text-xs text-muted-foreground mt-1">
                Al marcar esta casilla, usted declara que toda la información
                proporcionada es veraz y completa.
              </p>
              {errors.confirmacionDatos && (
                <p className="text-sm text-destructive mt-2">
                  {errors.confirmacionDatos.message}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Información adicional */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h4 className="font-medium text-blue-900 mb-2">
            📋 Información importante
          </h4>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>
              • Una vez enviada la solicitud, no podrá modificar los datos.
            </li>
            <li>• Recibirá una confirmación por correo electrónico.</li>
            <li>
              • El tiempo de procesamiento estimado es de 5-10 días hábiles.
            </li>
            <li>• Conserve una copia de todos los documentos adjuntos.</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
};

export default FormSummary;
