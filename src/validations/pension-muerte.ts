import { z } from 'zod';

export const pensionMuerteSchema = z.object({
  // Step 1: Datos del causante
  causanteCI: z.string().min(11, 'El CI debe tener 11 dígitos').max(11, 'El CI debe tener 11 dígitos'),
  causanteNombres: z.string().min(1, 'Los nombres son obligatorios'),
  fechaDefuncion: z.string().min(1, 'La fecha de defunción es obligatoria'),
  anoInscripcion: z.number().min(1900, 'Año inválido'),
  tomo: z.string().min(1, 'El tomo es obligatorio'),
  folio: z.string().min(1, 'El folio es obligatorio'),
  registroCivil: z.string().min(1, 'El registro civil es obligatorio'),
  
  // Step 2: Datos laborales del causante
  cargoUltimo: z.string().min(1, 'El cargo es obligatorio'),
  categoriaOcupacional: z.string().min(1, 'La categoría ocupacional es obligatoria'),
  ultimoSalario: z.number().min(0, 'El salario debe ser mayor a 0'),
  actoHeroico: z.string().optional(),
  meritosLaborales: z.string().optional(),
  
  // Step 3: Datos del beneficiario
  beneficiarioCI: z.string().min(11, 'El CI debe tener 11 dígitos').max(11, 'El CI debe tener 11 dígitos'),
  beneficiarioNombres: z.string().min(1, 'Los nombres son obligatorios'),
  parentesco: z.string().min(1, 'El parentesco es obligatorio'),
  provinciaExpediente: z.string().min(1, 'La provincia es obligatoria'),
  municipioExpediente: z.string().min(1, 'El municipio es obligatorio'),
  entidadBancaria: z.string().min(1, 'La entidad bancaria es obligatoria'),
  
  // Step 4: Tutor (si aplica)
  tutorCI: z.string().optional(),
  tutorNombres: z.string().optional(),
  
  // Step 5: Documentos
  documentoParentesco: z.any().refine((file) => file && file.length > 0, 'El documento de parentesco es obligatorio'),
  declaracionJurada: z.any().optional(),
  dictamenMedico: z.any().optional(),
  documentoActoHeroico: z.any().optional()
});

export type PensionMuerteFormData = z.infer<typeof pensionMuerteSchema>;