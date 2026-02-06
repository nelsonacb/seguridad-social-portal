import type { EmplantillamientoFormData } from "@/validations/emplantillamiento";
import type { ReactNode } from "react";
import type { UseFormReturn } from "react-hook-form";

export interface Tramite {
  title: any;
  icon: ReactNode;
  estimatedTime: ReactNode;
  targetAudience: ReactNode;
  requirements: any;
  id: string;
  titulo: string;
  descripcion: string;
  categoria: "emplantillamiento" | "autorizacion" | "pension";
  requiereAuth: boolean;
  campos: Campo[];
  documentosRequeridos: string[];
}

export interface TramiteInstance {
  id: string;
  tramiteId: string;
  tramiteName: string;
  tramiteType: string;
  applicantName: string;
  applicantEmail: string;
  status: "pendiente" | "en_revision" | "aprobado" | "rechazado" | "completado";
  submissionDate: Date;
  lastUpdate: Date;
  estimatedCompletion?: Date;
  documents: string[];
  comments?: string;
  priority: "baja" | "media" | "alta";
}

export interface Campo {
  id: string;
  nombre: string;
  tipo:
    | "text"
    | "email"
    | "number"
    | "select"
    | "date"
    | "file"
    | "textarea"
    | "checkbox";
  obligatorio: boolean;
  opciones?: string[];
  step: number;

  // Nuevas propiedades
  soloLectura?: boolean;
  cargaAutomatica?: boolean;
  condicional?: string;
  dependeDe?: string;
  seccion?: string;
  descripcionAyuda?: string;
  descripcion?: string;
  placeholder?: string;
  validacion?: string;
  formatosPermitidos?: string[];
  editable?: boolean;
  valorDe?: string;
}

export interface FormData {
  [key: string]: any;
}

export interface StepFormProps {
  tramite: Tramite;
  onSubmit: (data: FormData) => void;
  onCancel: () => void;
}

export interface AuthCardProps {
  title: string;
  description?: string;
  footer?: React.ReactNode;
  children: React.ReactNode;
}

export interface FileUploadProps {
  onFileSelect: (files: File[]) => void;
  value?: File[];
  accept?: string;
  maxSize?: number;
  multiple?: boolean;
  required?: boolean;
  label: string;
  description?: string;
  error?: string;
}

export interface FormStepProps {
  step: number;
  title: string;
  description?: string;
  campos: Campo[];
  form: UseFormReturn<any>;
  isActive: boolean;
}

export interface SidebarProps {
  onTramiteSelect?: (tramiteId: string) => void;
  selectedTramite?: string;
}

export interface TramiteCardProps {
  tramite: Tramite;
  onSelect?: () => void;
  showActions?: boolean;
}

export interface TramiteDetailProps {
  tramite: Tramite;
}

export interface TramiteFormProps {
  tramite: Tramite;
  onBack?: () => void;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: "info" | "success" | "warning" | "error";
  timestamp: Date;
  read: boolean;
}

export interface AuthViewProps {
  children: React.ReactNode;
}

export interface FormSummaryProps {
  form: UseFormReturn<EmplantillamientoFormData>;
  step: number;
  title: string;
  isActive: boolean;
}

export interface TramitesSidebarProps {
  selectedType: string | null;
  onTypeSelect: (tramiteId: string | null) => void;
  isOpen: boolean;
  onClose: () => void;
}

export interface TramitesTableProps {
  tramites: TramiteInstance[];
  selectedType: string | null;
}

export interface User {
  id: number;
  email: string;
  name: string;
  username: string;
  avatar: string;
  active: boolean;
  createdAt: string | null;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
  setUser: (user: User | null) => void;
}
