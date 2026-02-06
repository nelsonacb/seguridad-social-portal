import {
  Building,
  Users,
  CreditCard,
  FileText,
  AlertCircle,
  CheckCircle,
  Info,
} from "lucide-react";
import type { Notification } from "../interfaces";

export const API_GATEWAY_INGRESS = import.meta.env.VITE_API_GATEWAY_INGRESS as string;
export const API_KEY = import.meta.env.VITE_API_KEY as string;

export const getCategoryIcon = (categoria: string) => {
  switch (categoria) {
    case "emplantillamiento":
      return <Building className="h-4 w-4" />;
    case "autorizacion":
      return <Users className="h-4 w-4" />;
    case "pension":
      return <CreditCard className="h-4 w-4" />;
    default:
      return <FileText className="h-4 w-4" />;
  }
};

export const getCategoryColor = (categoria: string) => {
  switch (categoria) {
    case "emplantillamiento":
      return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300";
    case "autorizacion":
      return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300";
    case "pension":
      return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300";
    default:
      return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300";
  }
};

export const getStepTitle = (step: number) => {
  switch (step) {
    case 1:
      return "Datos de la entidad";
    case 2:
      return "Datos del responsable de la entidad";
    case 3:
      return "Resumen de datos";
    default:
      return `Paso ${step}`;
  }
};

export const getStepDescription = (step: number) => {
  switch (step) {
    case 1:
      return "Complete la información de la entidad";
    case 2:
      return "Proporcione los datos del responsable";
    case 3:
      return "Revise cuidadosamente todos los datos antes de enviar";
    default:
      return "Complete la información solicitada";
  }
};

export const getNotificationIcon = (type: Notification["type"]) => {
  switch (type) {
    case "success":
      return <CheckCircle className="h-4 w-4 text-green-500" />;
    case "warning":
      return <AlertCircle className="h-4 w-4 text-yellow-500" />;
    case "error":
      return <AlertCircle className="h-4 w-4 text-red-500" />;
    default:
      return <Info className="h-4 w-4 text-blue-500" />;
  }
};

export const formatTimestamp = (timestamp: Date) => {
  const now = new Date();
  const diff = now.getTime() - timestamp.getTime();
  const minutes = Math.floor(diff / (1000 * 60));
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  if (minutes < 60) {
    return `hace ${minutes} min`;
  } else if (hours < 24) {
    return `hace ${hours}h`;
  } else {
    return `hace ${days}d`;
  }
};

export const getFieldTypeLabel = (tipo: string) => {
  switch (tipo) {
    case "text":
      return "Texto";
    case "email":
      return "Correo electrónico";
    case "number":
      return "Número";
    case "select":
      return "Selección";
    case "date":
      return "Fecha";
    case "file":
      return "Archivo";
    case "textarea":
      return "Texto largo";
    default:
      return tipo;
  }
};

  // Función para obtener las iniciales del nombre
  export const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((word) => word.charAt(0))
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };
