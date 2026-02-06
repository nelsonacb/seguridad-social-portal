import { z } from 'zod';

export const pensionEdadSchema = z.object({
  // Step 1: Datos del promovente
  promoventeCI: z.string().min(11, 'El CI debe tener 11 dígitos').max(11, 'El CI debe tener 11 dígitos'),
  promoventeNombres: z.string().min(1, 'Los nombres son obligatorios'),
  origenTramite: z.string().min(1, 'Debe seleccionar el origen del trámite'),
  
  // Step 2: Datos laborales
  cargoActual: z.string().min(1, 'El cargo es obligatorio'),
  categoriaOcupacional: z.string().min(1, 'La categoría ocupacional es obligatoria'),
  ultimoSalario: z.number().min(0, 'El salario debe ser mayor a 0'),
  meritosLaborales: z.string().optional(),
  porcentajeIncremento: z.number().min(10).max(25).optional(),
  
  // Step 3: Datos del beneficiario
  provinciaExpediente: z.string().min(1, 'La provincia es obligatoria'),
  municipioExpediente: z.string().min(1, 'El municipio es obligatorio'),
  entidadBancaria: z.string().min(1, 'La entidad bancaria es obligatoria'),
  agenciaSucursal: z.string().min(1, 'La agencia es obligatoria'),
  
  // Step 4: Documentos
  solicitudFirmada: z.any().refine((file) => file && file.length > 0, 'La solicitud firmada es obligatoria'),
  documentoMeritos: z.any().optional()
});

export type PensionEdadFormData = z.infer<typeof pensionEdadSchema>;