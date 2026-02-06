import { z } from 'zod';

export const pensionInvalidezSchema = z.object({
  // Step 1: Datos del promovente
  promoventeCI: z.string().min(11, 'El CI debe tener 11 dígitos').max(11, 'El CI debe tener 11 dígitos'),
  promoventeNombres: z.string().min(1, 'Los nombres son obligatorios'),
  origenTramite: z.string().min(1, 'Debe seleccionar el origen del trámite'),
  
  // Step 2: Datos del dictamen médico
  fechaEmisionDictamen: z.string().min(1, 'La fecha de emisión es obligatoria'),
  origenInvalidez: z.string().min(1, 'El origen de la invalidez es obligatorio'),
  requiereAsistencia: z.string().min(1, 'Debe especificar si requiere asistencia'),
  invalidezIrreversible: z.string().min(1, 'Debe especificar si la invalidez es irreversible'),
  
  // Step 3: Datos laborales
  cargoActual: z.string().min(1, 'El cargo es obligatorio'),
  categoriaOcupacional: z.string().min(1, 'La categoría ocupacional es obligatoria'),
  ultimoSalario: z.number().min(0, 'El salario debe ser mayor a 0'),
  actoHeroico: z.string().optional(),
  meritosLaborales: z.string().optional(),
  
  // Step 4: Datos del beneficiario
  provinciaExpediente: z.string().min(1, 'La provincia es obligatoria'),
  municipioExpediente: z.string().min(1, 'El municipio es obligatorio'),
  entidadBancaria: z.string().min(1, 'La entidad bancaria es obligatoria'),
  
  // Step 5: Documentos
  dictamenMedico: z.any().refine((file) => file && file.length > 0, 'El dictamen médico es obligatorio'),
  solicitudFirmada: z.any().optional(),
  documentoActoHeroico: z.any().optional(),
  documentoMeritos: z.any().optional()
});

export type PensionInvalidezFormData = z.infer<typeof pensionInvalidezSchema>;