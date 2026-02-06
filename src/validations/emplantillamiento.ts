import { z } from "zod"

export const emplantillamientoSchema = z
  .object({
    // Step 1: Datos de la entidad
    codigoREEUP: z.string().min(1, "El código REEUP es obligatorio"),

    // Campos cargados automáticamente desde DUINE (opcionales para validación)
    descripcionDUINE: z.string().optional(),
    direccionDUINE: z.string().optional(),
    siglasDUINE: z.string().optional(),
    provinciaDUINE: z.string().optional(),
    municipioDUINE: z.string().optional(),
    formaOrganizativaDUINE: z.string().optional(),

    // Selector de tipo de entidad
    tipoEntidad: z.enum(["Propios", "Entidad superior"], {
      required_error: "Debe seleccionar el tipo de entidad",
    }),

    // Campos condicionales (solo obligatorios si tipoEntidad === 'Entidad superior')
    descripcionPropia: z.string().optional(),
    direccionPropia: z.string().optional(),
    siglasPropia: z.string().optional(),
    provinciaPropia: z.string().optional(),
    municipioPropio: z.string().optional(),
    formaOrganizativaPropia: z.string().optional(),

    // Otros datos
    telefono: z
      .string()
      .regex(/^\d{8}$/, "El teléfono debe tener exactamente 8 dígitos")
      .optional()
      .or(z.literal("")),
    correoElectronico: z.string().email("Correo electrónico inválido").optional().or(z.literal("")),
    motivoActualizacion: z.string().optional(),
    resolucionCreacion: z.any().refine((file) => file && file.length > 0, "La resolución de creación es obligatoria"),

    // Step 2: Responsable de la entidad
    responsableCI: z.string().regex(/^\d{11}$/, "El CI debe tener exactamente 11 dígitos"),

    // Campos cargados automáticamente desde FUC
    responsableNombres: z.string().optional(),
    responsableDireccion: z.string().optional(),
    responsableFirma: z.string().optional(),

    // Otros datos del responsable
    responsableTelefono: z.string().optional(),
    responsableCorreo: z
      .string()
      .email("Correo electrónico inválido")
      .min(1, "El correo del responsable es obligatorio"),
    responsableCargo: z.string().min(1, "El cargo es obligatorio"),
    nombramientoResponsable: z.any().refine((file) => file && file.length > 0, "El nombramiento es obligatorio"),

    // Step 3: Confirmación
    confirmacionDatos: z.boolean().refine((val) => val === true, "Debe confirmar que los datos son correctos"),
  })
  .refine(
    (data) => {
      // Validación condicional: si tipoEntidad es 'Entidad superior',
      // los campos propios son obligatorios
      if (data.tipoEntidad === "Entidad superior") {
        return (
          data.descripcionPropia &&
          data.direccionPropia &&
          data.provinciaPropia &&
          data.municipioPropio &&
          data.formaOrganizativaPropia
        )
      }
      return true
    },
    {
      message: 'Los datos propios de la entidad son obligatorios cuando se selecciona "Entidad superior"',
      path: ["descripcionPropia"], // Mostrar error en el primer campo
    },
  )

export type EmplantillamientoFormData = z.infer<typeof emplantillamientoSchema>
