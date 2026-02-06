import { useState  } from 'react';
import type { Tramite, FormData } from '../interfaces';
import { tramites } from '../data/tramites';

export const useTramites = () => {
  const [allTramites] = useState<Tramite[]>(tramites);
  const [loading, setLoading] = useState(false);

  const getTramiteById = (id: string): Tramite | undefined => {
    return allTramites.find(tramite => tramite.id === id);
  };

  const submitTramite = async (tramiteId: string, formData: FormData) => {
    setLoading(true);
    try {
      // Simular envío de datos
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Aquí iría la lógica real de envío
      console.log('Trámite enviado:', { tramiteId, formData });
      
      return { success: true, message: 'Trámite enviado exitosamente' };
    } catch (error) {
      return { success: false, message: 'Error al enviar el trámite' };
    } finally {
      setLoading(false);
    }
  };

  const getTramitesByCategory = (category: string): Tramite[] => {
    if (category === 'all') return allTramites;
    return allTramites.filter(tramite => tramite.categoria === category);
  };

  return {
    tramites: allTramites,
    loading,
    getTramiteById,
    submitTramite,
    getTramitesByCategory
  };
};