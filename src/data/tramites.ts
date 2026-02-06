import type { Tramite } from '../interfaces';

export const tramites: Tramite[] = [
  {
    "id": "emplantillamiento",
    "titulo": "Emplantillamiento o inscripción de entidades",
    "descripcion": "Registro de entidades para la gestión de derechos de la seguridad social",
    "categoria": "emplantillamiento",
    "requiereAuth": false,
    "documentosRequeridos": ["Resolución de creación de la entidad (PDF)", "Nombramiento del responsable (PDF)"],
    "campos": [
      // Step 1: Datos de la entidad
      {
        "id": "codigoREEUP",
        "nombre": "Código REEUP de la entidad o entidad superior",
        "tipo": "number",
        "obligatorio": true,
        "step": 1,
        "descripcionAyuda": "Si no tiene REEUP, ingresar código de la entidad superior a la que se subordina"
      },
      {
        "id": "descripcionDUINE",
        "nombre": "Descripción",
        "tipo": "text",
        "obligatorio": false,
        "step": 1,
        "soloLectura": true,
        "cargaAutomatica": true
      },
      {
        "id": "direccionDUINE",
        "nombre": "Dirección",
        "tipo": "text",
        "obligatorio": false,
        "step": 1,
        "soloLectura": true,
        "cargaAutomatica": true
      },
      {
        "id": "siglasDUINE",
        "nombre": "Siglas",
        "tipo": "text",
        "obligatorio": false,
        "step": 1,
        "soloLectura": true,
        "cargaAutomatica": true
      },
      {
        "id": "provinciaDUINE",
        "nombre": "Provincia",
        "tipo": "text",
        "obligatorio": false,
        "step": 1,
        "soloLectura": true,
        "cargaAutomatica": true
      },
      {
        "id": "municipioDUINE",
        "nombre": "Municipio",
        "tipo": "text",
        "obligatorio": false,
        "step": 1,
        "soloLectura": true,
        "cargaAutomatica": true
      },
      {
        "id": "formaOrganizativaDUINE",
        "nombre": "Forma organizativa",
        "tipo": "text",
        "obligatorio": false,
        "step": 1,
        "soloLectura": true,
        "cargaAutomatica": true
      },
      {
        "id": "tipoEntidad",
        "nombre": "¿Los datos declarados corresponden a esta entidad o a una de nivel superior?",
        "tipo": "select",
        "obligatorio": true,
        "step": 1,
        "opciones": ["Propios", "Entidad superior"]
      },
      {
        "id": "descripcionPropia",
        "nombre": "Descripción",
        "tipo": "text",
        "obligatorio": true,
        "step": 1,
        "condicional": "tipoEntidad === 'Entidad superior'",
        "seccion": "Datos propios de la entidad"
      },
      {
        "id": "direccionPropia",
        "nombre": "Dirección",
        "tipo": "text",
        "obligatorio": true,
        "step": 1,
        "condicional": "tipoEntidad === 'Entidad superior'"
      },
      {
        "id": "siglasPropia",
        "nombre": "Siglas",
        "tipo": "text",
        "obligatorio": false,
        "step": 1,
        "condicional": "tipoEntidad === 'Entidad superior'"
      },
      {
        "id": "provinciaPropia",
        "nombre": "Provincia",
        "tipo": "select",
        "obligatorio": true,
        "step": 1,
        "condicional": "tipoEntidad === 'Entidad superior'"
      },
      {
        "id": "municipioPropio",
        "nombre": "Municipio",
        "tipo": "select",
        "obligatorio": true,
        "step": 1,
        "condicional": "tipoEntidad === 'Entidad superior'",
        "dependeDe": "provinciaPropia"
      },
      {
        "id": "formaOrganizativaPropia",
        "nombre": "Forma organizativa",
        "tipo": "select",
        "obligatorio": true,
        "step": 1,
        "condicional": "tipoEntidad === 'Entidad superior'",
        "opciones": ["Empresa Estatal", "Unidad Presupuestada", "Cooperativa", "Organización Social", "Otra"]
      },
      {
        "id": "telefono",
        "nombre": "Teléfono",
        "tipo": "text",
        "obligatorio": false,
        "step": 1,
        "seccion": "Otros datos",
        "validacion": "8 dígitos",
        "placeholder": "+53"
      },
      {
        "id": "correoElectronico",
        "nombre": "Correo electrónico",
        "tipo": "email",
        "obligatorio": false,
        "step": 1
      },
      {
        "id": "motivoActualizacion",
        "nombre": "Motivo de actualización",
        "tipo": "textarea",
        "obligatorio": false,
        "step": 1,
        "condicional": "sesionActiva === true",
        "descripcion": "Solo aplica cuando el trámite se realiza desde una sesión activa"
      },
      {
        "id": "resolucionCreacion",
        "nombre": "Resolución de creación",
        "tipo": "file",
        "obligatorio": true,
        "step": 1,
        "formatosPermitidos": ["PDF"]
      },
  
      // Step 2: Datos del responsable de la entidad
      {
        "id": "responsableCI",
        "nombre": "Número de identidad permanente",
        "tipo": "text",
        "obligatorio": true,
        "step": 2,
        "validacion": "11 dígitos",
        "seccion": "Datos personales"
      },
      {
        "id": "responsableNombres",
        "nombre": "Nombres y apellidos",
        "tipo": "text",
        "obligatorio": false,
        "step": 2,
        "soloLectura": true,
        "cargaAutomatica": true
      },
      {
        "id": "responsableDireccion",
        "nombre": "Dirección particular",
        "tipo": "text",
        "obligatorio": false,
        "step": 2,
        "soloLectura": true,
        "cargaAutomatica": true
      },
      {
        "id": "responsableFirma",
        "nombre": "Firma autógrafa",
        "tipo": "text",
        "obligatorio": false,
        "step": 2,
        "soloLectura": true,
        "cargaAutomatica": true
      },
      {
        "id": "responsableTelefono",
        "nombre": "Teléfono",
        "tipo": "text",
        "obligatorio": false,
        "step": 2,
        "seccion": "Otros datos"
      },
      {
        "id": "responsableCorreo",
        "nombre": "Correo electrónico",
        "tipo": "email",
        "obligatorio": true,
        "step": 2
      },
      {
        "id": "responsableCargo",
        "nombre": "Cargo",
        "tipo": "select",
        "obligatorio": true,
        "step": 2,
        "editable": true,
        "opciones": ["Director", "Coordinador", "Presidente"],
        "descripcion": "Dropdown editable. Se selecciona si existe, o se adiciona"
      },
      {
        "id": "nombramientoResponsable",
        "nombre": "Nombramiento",
        "tipo": "file",
        "obligatorio": true,
        "step": 2,
        "formatosPermitidos": ["PDF"]
      },
  
      // Step 3: Resumen de datos (campos únicos para mostrar valores)
      {
        "id": "resumen_codigoREEUP",
        "nombre": "Código REEUP de la entidad o entidad superior",
        "tipo": "text",
        "obligatorio": false,
        "step": 3,
        "soloLectura": true,
        "seccion": "Sección 1: Datos de la entidad",
        "valorDe": "codigoREEUP"
      },
      {
        "id": "resumen_descripcion",
        "nombre": "Descripción",
        "tipo": "text",
        "obligatorio": false,
        "step": 3,
        "soloLectura": true,
        "valorDe": "descripcionDUINE|descripcionPropia"
      },
      {
        "id": "resumen_direccion",
        "nombre": "Dirección",
        "tipo": "text",
        "obligatorio": false,
        "step": 3,
        "soloLectura": true,
        "valorDe": "direccionDUINE|direccionPropia"
      },
      {
        "id": "resumen_siglas",
        "nombre": "Siglas",
        "tipo": "text",
        "obligatorio": false,
        "step": 3,
        "soloLectura": true,
        "valorDe": "siglasDUINE|siglasPropia"
      },
      {
        "id": "resumen_provincia",
        "nombre": "Provincia",
        "tipo": "text",
        "obligatorio": false,
        "step": 3,
        "soloLectura": true,
        "valorDe": "provinciaDUINE|provinciaPropia"
      },
      {
        "id": "resumen_municipio",
        "nombre": "Municipio",
        "tipo": "text",
        "obligatorio": false,
        "step": 3,
        "soloLectura": true,
        "valorDe": "municipioDUINE|municipioPropio"
      },
      {
        "id": "resumen_formaOrganizativa",
        "nombre": "Forma organizativa",
        "tipo": "text",
        "obligatorio": false,
        "step": 3,
        "soloLectura": true,
        "valorDe": "formaOrganizativaDUINE|formaOrganizativaPropia"
      },
      {
        "id": "resumen_tipoEntidad",
        "nombre": "Tipo de entidad",
        "tipo": "text",
        "obligatorio": false,
        "step": 3,
        "soloLectura": true,
        "valorDe": "tipoEntidad"
      },
      {
        "id": "resumen_telefono",
        "nombre": "Teléfono",
        "tipo": "text",
        "obligatorio": false,
        "step": 3,
        "soloLectura": true,
        "valorDe": "telefono"
      },
      {
        "id": "resumen_correoElectronico",
        "nombre": "Correo electrónico",
        "tipo": "text",
        "obligatorio": false,
        "step": 3,
        "soloLectura": true,
        "valorDe": "correoElectronico"
      },
      {
        "id": "resumen_motivoActualizacion",
        "nombre": "Motivo de actualización",
        "tipo": "text",
        "obligatorio": false,
        "step": 3,
        "soloLectura": true,
        "valorDe": "motivoActualizacion",
        "condicional": "motivoActualizacion && motivoActualizacion !== ''"
      },
      {
        "id": "resumen_resolucionCreacion",
        "nombre": "Resolución de creación",
        "tipo": "file",
        "obligatorio": false,
        "step": 3,
        "soloLectura": true,
        "valorDe": "resolucionCreacion"
      },
  
      // Sección 2: Datos del responsable
      {
        "id": "resumen_responsableCI",
        "nombre": "Número de identidad permanente",
        "tipo": "text",
        "obligatorio": false,
        "step": 3,
        "soloLectura": true,
        "seccion": "Sección 2: Datos del responsable de la entidad",
        "valorDe": "responsableCI"
      },
      {
        "id": "resumen_responsableNombres",
        "nombre": "Nombres y apellidos",
        "tipo": "text",
        "obligatorio": false,
        "step": 3,
        "soloLectura": true,
        "valorDe": "responsableNombres"
      },
      {
        "id": "resumen_responsableDireccion",
        "nombre": "Dirección particular",
        "tipo": "text",
        "obligatorio": false,
        "step": 3,
        "soloLectura": true,
        "valorDe": "responsableDireccion"
      },
      {
        "id": "resumen_responsableFirma",
        "nombre": "Firma autógrafa",
        "tipo": "text",
        "obligatorio": false,
        "step": 3,
        "soloLectura": true,
        "valorDe": "responsableFirma"
      },
      {
        "id": "resumen_responsableTelefono",
        "nombre": "Teléfono",
        "tipo": "text",
        "obligatorio": false,
        "step": 3,
        "soloLectura": true,
        "valorDe": "responsableTelefono"
      },
      {
        "id": "resumen_responsableCorreo",
        "nombre": "Correo electrónico",
        "tipo": "text",
        "obligatorio": false,
        "step": 3,
        "soloLectura": true,
        "valorDe": "responsableCorreo"
      },
      {
        "id": "resumen_responsableCargo",
        "nombre": "Cargo",
        "tipo": "text",
        "obligatorio": false,
        "step": 3,
        "soloLectura": true,
        "valorDe": "responsableCargo"
      },
      {
        "id": "resumen_nombramientoResponsable",
        "nombre": "Nombramiento",
        "tipo": "file",
        "obligatorio": false,
        "step": 3,
        "soloLectura": true,
        "valorDe": "nombramientoResponsable"
      },
  
      // Checkbox de confirmación
      {
        "id": "confirmacionDatos",
        "nombre": "Confirmo que los datos son correctos",
        "tipo": "checkbox",
        "obligatorio": true,
        "step": 3,
        "descripcion": "Al marcar esta casilla, usted declara que toda la información proporcionada es veraz y completa."
      }
    ],
    "title": "Emplantillamiento",
    "icon": "Building2",
    "estimatedTime": "15-20 minutos",
    "targetAudience": "Entidades que requieren registro en seguridad social",
    "requirements": "Resolución de creación y nombramiento del responsable"
  }  
  ,
  {
    id: 'personas-autorizadas',
    titulo: 'Declaración de personas autorizadas',
    descripcion: 'Declaración de personas autorizadas por la entidad para gestión de derechos',
    categoria: 'autorizacion',
    requiereAuth: true,
    documentosRequeridos: [
      'Declaración de personas autorizadas firmada'
    ],
    campos: [
      // Step 1: Datos de la persona autorizada
      { id: 'personaCI', nombre: 'Número de Identidad', tipo: 'text', obligatorio: true, step: 1 },
      { id: 'personaNombres', nombre: 'Nombres y Apellidos', tipo: 'text', obligatorio: true, step: 1 },
      { id: 'cargo', nombre: 'Cargo', tipo: 'text', obligatorio: true, step: 1 },
      {
        id: 'tramitesAutorizados', nombre: 'Trámites Autorizados', tipo: 'select', obligatorio: true, step: 1,
        opciones: ['Trámites de pensión', 'Prestaciones a corto plazo', 'Emplantillamiento']
      },
      { id: 'telefonoPersona', nombre: 'Teléfono', tipo: 'text', obligatorio: false, step: 1 },
      { id: 'correoPersona', nombre: 'Correo Electrónico', tipo: 'email', obligatorio: true, step: 1 },

      // Step 2: Documentos
      { id: 'declaracionAutorizacion', nombre: 'Declaración de Autorización', tipo: 'file', obligatorio: true, step: 2 }
    ],
    title: undefined,
    icon: undefined,
    estimatedTime: undefined,
    targetAudience: undefined,
    requirements: undefined
  },
  {
    id: 'pension-edad',
    titulo: 'Solicitud de pensión por edad',
    descripcion: 'Solicitud de pensión por edad para trabajadores',
    categoria: 'pension',
    requiereAuth: true,
    documentosRequeridos: [
      'Solicitud firmada por el trabajador'
    ],
    campos: [
      // Step 1: Datos del promovente
      { id: 'promovente CI', nombre: 'Número de Identidad', tipo: 'text', obligatorio: true, step: 1 },
      { id: 'promoventeNombres', nombre: 'Nombres y Apellidos', tipo: 'text', obligatorio: true, step: 1 },
      {
        id: 'origenTramite', nombre: 'Origen del Trámite', tipo: 'select', obligatorio: true, step: 1,
        opciones: ['Solicitud de trabajador vinculado', 'Trámite promovido de oficio', 'Solicitud de trabajador desvinculado']
      },

      // Step 2: Datos laborales
      { id: 'cargoActual', nombre: 'Cargo Actual o Último Ocupado', tipo: 'text', obligatorio: true, step: 2 },
      {
        id: 'categoriaOcupacional', nombre: 'Categoría Ocupacional', tipo: 'select', obligatorio: true, step: 2,
        opciones: ['Obrero', 'Servicio', 'Administrativo', 'Técnico', 'Dirigente']
      },
      { id: 'ultimoSalario', nombre: 'Último Salario Devengado', tipo: 'number', obligatorio: true, step: 2 },
      { id: 'meritosLaborales', nombre: 'Méritos Laborales Excepcionales', tipo: 'textarea', obligatorio: false, step: 2 },
      { id: 'porcentajeIncremento', nombre: 'Porcentaje de Incremento (10%-25%)', tipo: 'number', obligatorio: false, step: 2 },

      // Step 3: Datos del beneficiario
      { id: 'provinciaExpediente', nombre: 'Provincia donde se radicará expediente', tipo: 'select', obligatorio: true, step: 3 },
      { id: 'municipioExpediente', nombre: 'Municipio donde se radicará expediente', tipo: 'select', obligatorio: true, step: 3 },
      {
        id: 'entidadBancaria', nombre: 'Entidad Bancaria', tipo: 'select', obligatorio: true, step: 3,
        opciones: ['Metropolitano', 'BANDEC', 'BPA', 'Correos de Cuba', 'Cadeca']
      },
      { id: 'agenciaSucursal', nombre: 'Agencia o Sucursal', tipo: 'select', obligatorio: true, step: 3 },

      // Step 4: Documentos
      { id: 'solicitudFirmada', nombre: 'Solicitud Firmada', tipo: 'file', obligatorio: true, step: 4 },
      { id: 'documentoMeritos', nombre: 'Documento de Méritos Laborales', tipo: 'file', obligatorio: false, step: 4 }
    ],
    title: undefined,
    icon: undefined,
    estimatedTime: undefined,
    targetAudience: undefined,
    requirements: undefined
  },
  {
    id: 'pension-invalidez',
    titulo: 'Solicitud de pensión por invalidez total',
    descripcion: 'Solicitud de pensión por invalidez total para trabajadores',
    categoria: 'pension',
    requiereAuth: true,
    documentosRequeridos: [
      'Dictamen de la Comisión de Peritaje Médico Laboral',
      'Solicitud firmada por el trabajador (si aplica)'
    ],
    campos: [
      // Step 1: Datos del promovente
      { id: 'promoventeCI', nombre: 'Número de Identidad', tipo: 'text', obligatorio: true, step: 1 },
      { id: 'promoventeNombres', nombre: 'Nombres y Apellidos', tipo: 'text', obligatorio: true, step: 1 },
      {
        id: 'origenTramite', nombre: 'Origen del Trámite', tipo: 'select', obligatorio: true, step: 1,
        opciones: ['Solicitud de trabajador vinculado', 'Trámite promovido de oficio', 'Solicitud de trabajador desvinculado']
      },

      // Step 2: Datos del dictamen médico
      { id: 'fechaEmisionDictamen', nombre: 'Fecha de Emisión del Dictamen', tipo: 'date', obligatorio: true, step: 2 },
      {
        id: 'origenInvalidez', nombre: 'Origen de la Invalidez', tipo: 'select', obligatorio: true, step: 2,
        opciones: ['Origen común', 'Accidente del trabajo', 'Enfermedad profesional']
      },
      {
        id: 'requiereAsistencia', nombre: 'Requiere asistencia de otra persona', tipo: 'select', obligatorio: true, step: 2,
        opciones: ['Sí', 'No']
      },
      {
        id: 'invalidezIrreversible', nombre: 'La invalidez es irreversible', tipo: 'select', obligatorio: true, step: 2,
        opciones: ['Sí', 'No', 'Puede recuperar parcialmente']
      },

      // Step 3: Datos laborales
      { id: 'cargoActual', nombre: 'Cargo Actual o Último Ocupado', tipo: 'text', obligatorio: true, step: 3 },
      {
        id: 'categoriaOcupacional', nombre: 'Categoría Ocupacional', tipo: 'select', obligatorio: true, step: 3,
        opciones: ['Obrero', 'Servicio', 'Administrativo', 'Técnico', 'Dirigente']
      },
      { id: 'ultimoSalario', nombre: 'Último Salario Devengado', tipo: 'number', obligatorio: true, step: 3 },
      { id: 'actoHeroico', nombre: 'Acto Heroico', tipo: 'textarea', obligatorio: false, step: 3 },
      { id: 'meritosLaborales', nombre: 'Méritos Laborales Excepcionales', tipo: 'textarea', obligatorio: false, step: 3 },

      // Step 4: Datos del beneficiario
      { id: 'provinciaExpediente', nombre: 'Provincia donde se radicará expediente', tipo: 'select', obligatorio: true, step: 4 },
      { id: 'municipioExpediente', nombre: 'Municipio donde se radicará expediente', tipo: 'select', obligatorio: true, step: 4 },
      {
        id: 'entidadBancaria', nombre: 'Entidad Bancaria', tipo: 'select', obligatorio: true, step: 4,
        opciones: ['Metropolitano', 'BANDEC', 'BPA', 'Correos de Cuba', 'Cadeca']
      },

      // Step 5: Documentos
      { id: 'dictamenMedico', nombre: 'Dictamen Médico', tipo: 'file', obligatorio: true, step: 5 },
      { id: 'solicitudFirmada', nombre: 'Solicitud Firmada', tipo: 'file', obligatorio: false, step: 5 },
      { id: 'documentoActoHeroico', nombre: 'Documento Acto Heroico', tipo: 'file', obligatorio: false, step: 5 },
      { id: 'documentoMeritos', nombre: 'Documento Méritos Laborales', tipo: 'file', obligatorio: false, step: 5 }
    ],
    title: undefined,
    icon: undefined,
    estimatedTime: undefined,
    targetAudience: undefined,
    requirements: undefined
  },
  {
    id: 'pension-muerte',
    titulo: 'Solicitud de pensión por causa de muerte',
    descripcion: 'Solicitud de pensión por causa de muerte para beneficiarios',
    categoria: 'pension',
    requiereAuth: true,
    documentosRequeridos: [
      'Documentos probatorios de parentesco',
      'Declaración jurada (si aplica)'
    ],
    campos: [
      // Step 1: Datos del causante
      { id: 'causanteCI', nombre: 'CI del Causante', tipo: 'text', obligatorio: true, step: 1 },
      { id: 'causanteNombres', nombre: 'Nombres y Apellidos del Causante', tipo: 'text', obligatorio: true, step: 1 },
      { id: 'fechaDefuncion', nombre: 'Fecha de Defunción', tipo: 'date', obligatorio: true, step: 1 },
      { id: 'anoInscripcion', nombre: 'Año de Inscripción', tipo: 'number', obligatorio: true, step: 1 },
      { id: 'tomo', nombre: 'Tomo', tipo: 'text', obligatorio: true, step: 1 },
      { id: 'folio', nombre: 'Folio', tipo: 'text', obligatorio: true, step: 1 },
      { id: 'registroCivil', nombre: 'Registro Civil', tipo: 'text', obligatorio: true, step: 1 },

      // Step 2: Datos laborales del causante
      { id: 'cargoUltimo', nombre: 'Cargo Último Ocupado', tipo: 'text', obligatorio: true, step: 2 },
      {
        id: 'categoriaOcupacional', nombre: 'Categoría Ocupacional', tipo: 'select', obligatorio: true, step: 2,
        opciones: ['Obrero', 'Servicio', 'Administrativo', 'Técnico', 'Dirigente']
      },
      { id: 'ultimoSalario', nombre: 'Último Salario Devengado', tipo: 'number', obligatorio: true, step: 2 },
      { id: 'actoHeroico', nombre: 'Acto Heroico', tipo: 'textarea', obligatorio: false, step: 2 },
      { id: 'meritosLaborales', nombre: 'Méritos Laborales Excepcionales', tipo: 'textarea', obligatorio: false, step: 2 },

      // Step 3: Datos del beneficiario
      { id: 'beneficiarioCI', nombre: 'CI del Beneficiario', tipo: 'text', obligatorio: true, step: 3 },
      { id: 'beneficiarioNombres', nombre: 'Nombres y Apellidos', tipo: 'text', obligatorio: true, step: 3 },
      {
        id: 'parentesco', nombre: 'Parentesco', tipo: 'select', obligatorio: true, step: 3,
        opciones: ['Viuda', 'Viuda trabajadora', 'Viudo', 'Hijo/a menor de 17 años', 'Hijo/a mayor de 17 años incapacitado', 'Madre', 'Padre']
      },
      { id: 'provinciaExpediente', nombre: 'Provincia donde se radicará expediente', tipo: 'select', obligatorio: true, step: 3 },
      { id: 'municipioExpediente', nombre: 'Municipio donde se radicará expediente', tipo: 'select', obligatorio: true, step: 3 },
      {
        id: 'entidadBancaria', nombre: 'Entidad Bancaria', tipo: 'select', obligatorio: true, step: 3,
        opciones: ['Metropolitano', 'BANDEC', 'BPA', 'Correos de Cuba', 'Cadeca']
      },

      // Step 4: Tutor (si aplica)
      { id: 'tutorCI', nombre: 'CI del Tutor', tipo: 'text', obligatorio: false, step: 4 },
      { id: 'tutorNombres', nombre: 'Nombres del Tutor', tipo: 'text', obligatorio: false, step: 4 },

      // Step 5: Documentos
      { id: 'documentoParentesco', nombre: 'Documento de Parentesco', tipo: 'file', obligatorio: true, step: 5 },
      { id: 'declaracionJurada', nombre: 'Declaración Jurada', tipo: 'file', obligatorio: false, step: 5 },
      { id: 'dictamenMedico', nombre: 'Dictamen Médico (si aplica)', tipo: 'file', obligatorio: false, step: 5 },
      { id: 'documentoActoHeroico', nombre: 'Documento Acto Heroico', tipo: 'file', obligatorio: false, step: 5 }
    ],
    title: undefined,
    icon: undefined,
    estimatedTime: undefined,
    targetAudience: undefined,
    requirements: undefined
  }
];