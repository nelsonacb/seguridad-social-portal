import type { TramiteInstance } from "@/interfaces";

export const tramiteInstances: TramiteInstance[] = [
  // Emplantillamiento
  {
    id: 'EMP001',
    tramiteId: 'emplantillamiento',
    tramiteName: 'Emplantillamiento',
    tramiteType: 'Recursos Humanos',
    applicantName: 'María García López',
    applicantEmail: 'maria.garcia@email.com',
    status: 'en_revision',
    submissionDate: new Date('2024-01-15'),
    lastUpdate: new Date('2024-01-20'),
    estimatedCompletion: new Date('2024-02-15'),
    documents: ['CV.pdf', 'Cedula.pdf', 'Certificados.pdf'],
    priority: 'alta'
  },
  {
    id: 'EMP002',
    tramiteId: 'emplantillamiento',
    tramiteName: 'Emplantillamiento',
    tramiteType: 'Recursos Humanos',
    applicantName: 'Carlos Rodríguez',
    applicantEmail: 'carlos.rodriguez@email.com',
    status: 'aprobado',
    submissionDate: new Date('2024-01-10'),
    lastUpdate: new Date('2024-01-25'),
    estimatedCompletion: new Date('2024-02-10'),
    documents: ['CV.pdf', 'Cedula.pdf', 'Certificados.pdf', 'Contrato.pdf'],
    priority: 'media'
  },
  {
    id: 'EMP003',
    tramiteId: 'emplantillamiento',
    tramiteName: 'Emplantillamiento',
    tramiteType: 'Recursos Humanos',
    applicantName: 'Ana Martínez',
    applicantEmail: 'ana.martinez@email.com',
    status: 'pendiente',
    submissionDate: new Date('2024-01-22'),
    lastUpdate: new Date('2024-01-22'),
    documents: ['CV.pdf', 'Cedula.pdf'],
    priority: 'baja'
  },

  // Personas Autorizadas
  {
    id: 'PA001',
    tramiteId: 'personas-autorizadas',
    tramiteName: 'Personas Autorizadas',
    tramiteType: 'Administrativo',
    applicantName: 'Luis Fernández',
    applicantEmail: 'luis.fernandez@email.com',
    status: 'completado',
    submissionDate: new Date('2024-01-05'),
    lastUpdate: new Date('2024-01-18'),
    documents: ['Solicitud.pdf', 'Cedula_Solicitante.pdf', 'Cedula_Autorizado.pdf'],
    priority: 'media'
  },
  {
    id: 'PA002',
    tramiteId: 'personas-autorizadas',
    tramiteName: 'Personas Autorizadas',
    tramiteType: 'Administrativo',
    applicantName: 'Carmen Jiménez',
    applicantEmail: 'carmen.jimenez@email.com',
    status: 'rechazado',
    submissionDate: new Date('2024-01-12'),
    lastUpdate: new Date('2024-01-19'),
    documents: ['Solicitud.pdf', 'Cedula_Solicitante.pdf'],
    comments: 'Faltan documentos del autorizado',
    priority: 'baja'
  },

  // Pensión por Edad
  {
    id: 'PE001',
    tramiteId: 'pension-edad',
    tramiteName: 'Pensión por Edad',
    tramiteType: 'Pensiones',
    applicantName: 'Roberto Sánchez',
    applicantEmail: 'roberto.sanchez@email.com',
    status: 'en_revision',
    submissionDate: new Date('2024-01-08'),
    lastUpdate: new Date('2024-01-21'),
    estimatedCompletion: new Date('2024-03-08'),
    documents: ['Solicitud.pdf', 'Cedula.pdf', 'Certificado_Trabajo.pdf', 'Acta_Nacimiento.pdf'],
    priority: 'alta'
  },
  {
    id: 'PE002',
    tramiteId: 'pension-edad',
    tramiteName: 'Pensión por Edad',
    tramiteType: 'Pensiones',
    applicantName: 'Elena Morales',
    applicantEmail: 'elena.morales@email.com',
    status: 'aprobado',
    submissionDate: new Date('2023-12-15'),
    lastUpdate: new Date('2024-01-15'),
    documents: ['Solicitud.pdf', 'Cedula.pdf', 'Certificado_Trabajo.pdf', 'Acta_Nacimiento.pdf', 'Resolucion.pdf'],
    priority: 'alta'
  },

  // Pensión por Invalidez
  {
    id: 'PI001',
    tramiteId: 'pension-invalidez',
    tramiteName: 'Pensión por Invalidez',
    tramiteType: 'Pensiones',
    applicantName: 'Miguel Torres',
    applicantEmail: 'miguel.torres@email.com',
    status: 'pendiente',
    submissionDate: new Date('2024-01-20'),
    lastUpdate: new Date('2024-01-20'),
    documents: ['Solicitud.pdf', 'Cedula.pdf', 'Certificado_Medico.pdf'],
    priority: 'alta'
  },
  {
    id: 'PI002',
    tramiteId: 'pension-invalidez',
    tramiteName: 'Pensión por Invalidez',
    tramiteType: 'Pensiones',
    applicantName: 'Patricia Vega',
    applicantEmail: 'patricia.vega@email.com',
    status: 'en_revision',
    submissionDate: new Date('2024-01-14'),
    lastUpdate: new Date('2024-01-22'),
    estimatedCompletion: new Date('2024-03-14'),
    documents: ['Solicitud.pdf', 'Cedula.pdf', 'Certificado_Medico.pdf', 'Historial_Clinico.pdf'],
    priority: 'alta'
  },

  // Pensión por Muerte
  {
    id: 'PM001',
    tramiteId: 'pension-muerte',
    tramiteName: 'Pensión por Muerte',
    tramiteType: 'Pensiones',
    applicantName: 'Sofía Herrera',
    applicantEmail: 'sofia.herrera@email.com',
    status: 'completado',
    submissionDate: new Date('2023-12-20'),
    lastUpdate: new Date('2024-01-10'),
    documents: ['Solicitud.pdf', 'Cedula_Beneficiario.pdf', 'Acta_Defuncion.pdf', 'Certificado_Matrimonio.pdf', 'Resolucion.pdf'],
    priority: 'alta'
  },
  {
    id: 'PM002',
    tramiteId: 'pension-muerte',
    tramiteName: 'Pensión por Muerte',
    tramiteType: 'Pensiones',
    applicantName: 'Diego Castillo',
    applicantEmail: 'diego.castillo@email.com',
    status: 'rechazado',
    submissionDate: new Date('2024-01-16'),
    lastUpdate: new Date('2024-01-23'),
    documents: ['Solicitud.pdf', 'Cedula_Beneficiario.pdf', 'Acta_Defuncion.pdf'],
    comments: 'No cumple con los requisitos de parentesco',
    priority: 'media'
  }
];

export const getTramitesByType = (tramiteId?: string): TramiteInstance[] => {
  if (!tramiteId) return tramiteInstances;
  return tramiteInstances.filter(instance => instance.tramiteId === tramiteId);
};

export const getTramiteTypes = (): { id: string; name: string; count: number }[] => {
  const types = tramiteInstances.reduce((acc, instance) => {
    const existing = acc.find(t => t.id === instance.tramiteId);
    if (existing) {
      existing.count++;
    } else {
      acc.push({
        id: instance.tramiteId,
        name: instance.tramiteName,
        count: 1
      });
    }
    return acc;
  }, [] as { id: string; name: string; count: number }[]);

  return types;
};

export const getStatusColor = (status: TramiteInstance['status']): string => {
  switch (status) {
    case 'pendiente':
      return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
    case 'en_revision':
      return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
    case 'aprobado':
      return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
    case 'rechazado':
      return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
    case 'completado':
      return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
    default:
      return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
  }
};

export const getStatusText = (status: TramiteInstance['status']): string => {
  switch (status) {
    case 'pendiente':
      return 'Pendiente';
    case 'en_revision':
      return 'En Revisión';
    case 'aprobado':
      return 'Aprobado';
    case 'rechazado':
      return 'Rechazado';
    case 'completado':
      return 'Completado';
    default:
      return 'Desconocido';
  }
};

export const getPriorityColor = (priority: TramiteInstance['priority']): string => {
  switch (priority) {
    case 'alta':
      return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
    case 'media':
      return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
    case 'baja':
      return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
    default:
      return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300';
  }
};

export const getPriorityText = (priority: TramiteInstance['priority']): string => {
  switch (priority) {
    case 'alta':
      return 'Alta';
    case 'media':
      return 'Media';
    case 'baja':
      return 'Baja';
    default:
      return 'Normal';
  }
};