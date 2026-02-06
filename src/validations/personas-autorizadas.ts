import { z } from 'zod';

export const personasAutorizadasSchema = z.object({
  // Step 1: Datos de la persona autorizada
  personaCI: z.string().min(11, 'El CI debe tener 11 dígitos').max(11, 'El CI debe tener 11 dígitos'),
  personaNombres: z.string().min(1, 'Los nombres son obligatorios'),
  cargo: z.string().min(1, 'El cargo es obligatorio'),
  tramitesAutorizados: z.string().min(1, 'Debe seleccionar los trámites autorizados'),
  telefonoPersona: z.string().optional(),
  correoPersona: z.string().email('Correo electrónico inválido'),
  
  // Step 2: Documentos
  declaracionAutorizacion: z.any().refine((file) => file && file.length > 0, 'La declaración es obligatoria')
});

export type PersonasAutorizadasFormData = z.infer<typeof personasAutorizadasSchema>;