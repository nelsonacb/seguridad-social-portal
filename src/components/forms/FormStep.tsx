import React, { useEffect } from "react";
import type { FieldError } from "react-hook-form";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Checkbox } from "../ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import FileUpload from "./FileUpload";
import type { Campo, FormStepProps } from "../../interfaces";

// Datos estáticos por ahora - después se obtendrán de la API
const PROVINCIAS = [
  "La Habana",
  "Artemisa",
  "Mayabeque",
  "Matanzas",
  "Villa Clara",
  "Cienfuegos",
  "Sancti Spíritus",
  "Ciego de Ávila",
  "Camagüey",
  "Las Tunas",
  "Holguín",
  "Granma",
  "Santiago de Cuba",
  "Guantánamo",
  "Pinar del Río",
  "Isla de la Juventud",
];

// Municipios por provincia (ejemplo estático)
const MUNICIPIOS_POR_PROVINCIA: Record<string, string[]> = {
  "La Habana": [
    "Playa",
    "Plaza de la Revolución",
    "Centro Habana",
    "La Habana Vieja",
    "Regla",
    "La Habana del Este",
    "Guanabacoa",
    "San Miguel del Padrón",
    "Diez de Octubre",
    "Cerro",
    "Marianao",
    "La Lisa",
    "Boyeros",
    "Arroyo Naranjo",
    "Cotorro",
  ],
  Artemisa: [
    "Artemisa",
    "Alquízar",
    "Bauta",
    "Caimito",
    "Guanajay",
    "Güira de Melena",
    "Mariel",
    "San Antonio de los Baños",
    "Bahía Honda",
    "San Cristóbal",
    "Candelaria",
  ],
  // ... agregar más municipios según necesites
};

const FormStep: React.FC<FormStepProps> = ({
  step,
  title,
  description,
  campos,
  form,
  isActive,
}) => {
  const {
    register,
    formState: { errors },
    setValue,
    watch,
    setError,
    clearErrors,
  } = form;

  // Función para evaluar condiciones
  const evaluateCondition = (condition: string | undefined): boolean => {
    if (!condition) return true;

    const watchedValues = watch();

    try {
      let evaluableCondition = condition;
      Object.keys(watchedValues).forEach((key) => {
        const value = watchedValues[key];
        evaluableCondition = evaluableCondition.replace(
          new RegExp(`\\b${key}\\b`, "g"),
          typeof value === "string" ? `"${value}"` : String(value)
        );
      });

      return eval(evaluableCondition);
    } catch {
      return false;
    }
  };

  // Función para obtener el valor de resumen
  const getResumenValue = (valorDe: string | undefined): any => {
    if (!valorDe) return "";

    const watchedValues = watch();

    // Si valorDe contiene "|", significa que puede venir de múltiples campos
    if (valorDe.includes("|")) {
      const campos = valorDe.split("|");
      for (const campo of campos) {
        const valor = watchedValues[campo.trim()];
        if (valor) return valor;
      }
      return "";
    }

    return watchedValues[valorDe] || "";
  };

  // Registrar campos de archivo con validación personalizada
  useEffect(() => {
    campos.forEach((campo) => {
      if (campo.tipo === "file" && !campo.valorDe) {
        register(campo.id, {
          validate: (value) => {
            if (campo.obligatorio && (!value || value.length === 0)) {
              return `${campo.nombre} es obligatorio`;
            }
            return true;
          },
        });
      }
    });
  }, [register, campos]);

  const renderField = (campo: Campo) => {
    // Verificar si el campo debe mostrarse según su condición
    if (campo.condicional && !evaluateCondition(campo.condicional)) {
      return null;
    }

    const error = errors[campo.id] as FieldError | undefined;
    const value = watch(campo.id);

    // Si es un campo de resumen, obtener el valor del campo original
    let displayValue = value;
    if (campo.valorDe) {
      displayValue = getResumenValue(campo.valorDe);
      // Si no hay valor, no mostrar el campo
      if (
        !displayValue ||
        (Array.isArray(displayValue) && displayValue.length === 0)
      ) {
        return null;
      }
    }

    // Renderizar sección si existe
    const sectionHeader = campo.seccion ? (
      <div className="mt-6 mb-4 first:mt-0">
        <h4 className="text-sm font-semibold text-muted-foreground border-b pb-2">
          {campo.seccion}
        </h4>
      </div>
    ) : null;

    const fieldContent = (() => {
      switch (campo.tipo) {
        case "text":
        case "email":
          return (
            <div className="space-y-2">
              <Label htmlFor={campo.id}>
                {campo.nombre}{" "}
                {campo.obligatorio && (
                  <span className="text-destructive">*</span>
                )}
              </Label>
              {campo.descripcionAyuda && (
                <p className="text-xs text-muted-foreground">
                  {campo.descripcionAyuda}
                </p>
              )}
              <Input
                id={campo.id}
                type={campo.tipo}
                placeholder={campo.placeholder}
                readOnly={campo.soloLectura}
                value={campo.valorDe ? displayValue : undefined}
                {...(!campo.valorDe &&
                  register(campo.id, {
                    required: campo.obligatorio
                      ? `${campo.nombre} es obligatorio`
                      : false,
                    ...(campo.tipo === "email" && {
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: "Correo electrónico inválido",
                      },
                    }),
                    ...(campo.validacion === "8 dígitos" && {
                      pattern: {
                        value: /^\d{8}$/,
                        message: "Debe tener exactamente 8 dígitos",
                      },
                    }),
                    ...(campo.validacion === "11 dígitos" && {
                      pattern: {
                        value: /^\d{11}$/,
                        message: "Debe tener exactamente 11 dígitos",
                      },
                    }),
                  }))}
                className={`${error ? "border-destructive" : ""} ${
                  campo.soloLectura ? "bg-muted" : ""
                }`}
              />
              {error && (
                <p className="text-sm text-destructive">{error.message}</p>
              )}
            </div>
          );

        case "number":
          return (
            <div className="space-y-2">
              <Label htmlFor={campo.id}>
                {campo.nombre}{" "}
                {campo.obligatorio && (
                  <span className="text-destructive">*</span>
                )}
              </Label>
              {campo.descripcionAyuda && (
                <p className="text-xs text-muted-foreground">
                  {campo.descripcionAyuda}
                </p>
              )}
              <Input
                id={campo.id}
                type="number"
                readOnly={campo.soloLectura}
                value={campo.valorDe ? displayValue : undefined}
                {...(!campo.valorDe &&
                  register(campo.id, {
                    required: campo.obligatorio
                      ? `${campo.nombre} es obligatorio`
                      : false,
                    valueAsNumber: true,
                    min: { value: 0, message: "El valor debe ser mayor a 0" },
                  }))}
                className={`${error ? "border-destructive" : ""} ${
                  campo.soloLectura ? "bg-muted" : ""
                }`}
              />
              {error && (
                <p className="text-sm text-destructive">{error.message}</p>
              )}
            </div>
          );

        case "textarea":
          return (
            <div className="space-y-2">
              <Label htmlFor={campo.id}>
                {campo.nombre}{" "}
                {campo.obligatorio && (
                  <span className="text-destructive">*</span>
                )}
              </Label>
              {campo.descripcion && (
                <p className="text-xs text-muted-foreground">
                  {campo.descripcion}
                </p>
              )}
              <Textarea
                id={campo.id}
                readOnly={campo.soloLectura}
                value={campo.valorDe ? displayValue : undefined}
                {...(!campo.valorDe &&
                  register(campo.id, {
                    required: campo.obligatorio
                      ? `${campo.nombre} es obligatorio`
                      : false,
                  }))}
                className={`${error ? "border-destructive" : ""} ${
                  campo.soloLectura ? "bg-muted" : ""
                }`}
                rows={3}
              />
              {error && (
                <p className="text-sm text-destructive">{error.message}</p>
              )}
            </div>
          );

        case "select":
          let opciones = campo.opciones || [];

          if (campo.nombre.toLowerCase().includes("provincia")) {
            opciones = PROVINCIAS;
          } else if (
            campo.nombre.toLowerCase().includes("municipio") &&
            campo.dependeDe
          ) {
            const provinciaSeleccionada = watch(campo.dependeDe);
            opciones = provinciaSeleccionada
              ? MUNICIPIOS_POR_PROVINCIA[provinciaSeleccionada] || []
              : [];
          }

          return (
            <div className="space-y-2">
              <Label htmlFor={campo.id}>
                {campo.nombre}{" "}
                {campo.obligatorio && (
                  <span className="text-destructive">*</span>
                )}
              </Label>
              {campo.descripcion && (
                <p className="text-xs text-muted-foreground">
                  {campo.descripcion}
                </p>
              )}
              <Select
                value={campo.valorDe ? displayValue : value || ""}
                onValueChange={(selectedValue) => {
                  setValue(campo.id, selectedValue);
                  if (campo.nombre.toLowerCase().includes("provincia")) {
                    setValue("municipioPropio", "");
                  }
                }}
                disabled={campo.soloLectura}
              >
                <SelectTrigger className={error ? "border-destructive" : ""}>
                  <SelectValue
                    placeholder={`Seleccionar ${campo.nombre.toLowerCase()}`}
                  />
                </SelectTrigger>
                <SelectContent>
                  {opciones.map((opcion) => (
                    <SelectItem key={opcion} value={opcion}>
                      {opcion}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {error && (
                <p className="text-sm text-destructive">{error.message}</p>
              )}
            </div>
          );

        case "checkbox":
          return (
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id={campo.id}
                  checked={value || false}
                  onCheckedChange={(checked) => setValue(campo.id, checked)}
                />
                <Label
                  htmlFor={campo.id}
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                  {campo.nombre}{" "}
                  {campo.obligatorio && (
                    <span className="text-destructive">*</span>
                  )}
                </Label>
              </div>
              {campo.descripcion && (
                <p className="text-xs text-muted-foreground ml-6">
                  {campo.descripcion}
                </p>
              )}
              {error && (
                <p className="text-sm text-destructive ml-6">{error.message}</p>
              )}
            </div>
          );

        case "date":
          return (
            <div className="space-y-2">
              <Label htmlFor={campo.id}>
                {campo.nombre}{" "}
                {campo.obligatorio && (
                  <span className="text-destructive">*</span>
                )}
              </Label>
              <Input
                id={campo.id}
                type="date"
                readOnly={campo.soloLectura}
                value={campo.valorDe ? displayValue : undefined}
                {...(!campo.valorDe &&
                  register(campo.id, {
                    required: campo.obligatorio
                      ? `${campo.nombre} es obligatorio`
                      : false,
                  }))}
                className={`${error ? "border-destructive" : ""} ${
                  campo.soloLectura ? "bg-muted" : ""
                }`}
              />
              {error && (
                <p className="text-sm text-destructive">{error.message}</p>
              )}
            </div>
          );

        case "file":
          if (campo.valorDe) {
            // Mostrar información del archivo en el resumen
            const fileName =
              Array.isArray(displayValue) && displayValue.length > 0
                ? displayValue[0].name
                : "Archivo adjunto";
            return (
              <div className="space-y-2">
                <Label>{campo.nombre}:</Label>
                <div className="text-sm bg-muted px-3 py-2 rounded border">
                  📎 {fileName}
                </div>
              </div>
            );
          }

          return (
            <FileUpload
              value={value || []}
              label={campo.nombre}
              required={campo.obligatorio}
              onFileSelect={(files: File[]) => {
                setValue(campo.id, files);
                // Validación en tiempo real
                if (campo.obligatorio) {
                  if (files.length === 0) {
                    setError(campo.id, {
                      type: "required",
                      message: `${campo.nombre} es obligatorio`,
                    });
                  } else {
                    clearErrors(campo.id);
                  }
                }
              }}
              error={error?.message}
              description={`Formatos permitidos: ${
                campo.formatosPermitidos?.join(", ") || "PDF"
              }`}
            />
          );

        default:
          return null;
      }
    })();

    return (
      <div key={campo.id}>
        {sectionHeader}
        {fieldContent}
      </div>
    );
  };

  if (!isActive) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-medium">
            {step}
          </span>
          {title}
        </CardTitle>
        {description && (
          <p className="text-sm text-muted-foreground">{description}</p>
        )}
      </CardHeader>
      <CardContent className="space-y-6">{campos.map(renderField)}</CardContent>
    </Card>
  );
};

export default FormStep;
