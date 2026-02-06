import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/button';
import { Card, CardContent } from '../../components/ui/card';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '../../components/ui/tabs';
import { ArrowLeft, FileText, Play } from 'lucide-react';
import { Alert, AlertDescription } from '../../components/ui/alert';
import TramiteDetail from '../../components/tramites/TramiteDetail';
import TramiteForm from '../../components/tramites/TramiteForm';
import { useTramites } from '../../hooks/useTramites';
import { TramitesStart } from './tramites-start';

const TramiteView: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getTramiteById } = useTramites();
  const [activeTab, setActiveTab] = useState('form');

  const tramite = id ? getTramiteById(id) : undefined;

  if (!tramite) {
    return (
      <div className='container mx-auto px-4 py-8'>
        <Card>
          <CardContent className='text-center py-12'>
            <FileText className='h-16 w-16 mx-auto text-muted-foreground mb-4' />
            <h2 className='text-2xl font-semibold mb-2'>
              Trámite no encontrado
            </h2>
            <p className='text-muted-foreground mb-6'>
              El trámite que busca no existe o no está disponible.
            </p>
            <Button onClick={() => navigate('/')}>Volver al Inicio</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleStartTramite = () => {
    setActiveTab('form');
  };

  const handleBackToDetails = () => {
    setActiveTab('details');
  };

  return (
    <div className='container mx-auto px-4 py-8'>
      {/* Header */}
      <div className='flex items-center gap-4 mb-6'>
        <Button
          variant='outline'
          className='dark:hover:bg-[var(--color-azul-claro)]'
          size='sm'
          onClick={() => navigate('/')}
        >
          <ArrowLeft className='h-4 w-4 mr-2' />
          Volver
        </Button>
        <div>
          <h1 className='text-3xl font-bold'>{tramite.titulo}</h1>
          <p className='text-muted-foreground'>Gestión de trámites en línea</p>
        </div>
      </div>

      {/* Advertencia de autenticación */}
      {tramite.requiereAuth && (
        <Alert className='mb-6'>
          <AlertDescription>
            Este trámite requiere autenticación. Asegúrese de tener sus
            credenciales válidas antes de continuar.
          </AlertDescription>
        </Alert>
      )}

      {/* Tabs */}
      <Tabs
        value={activeTab}
        onValueChange={setActiveTab}
      >
        <TabsList className='grid w-full grid-cols-2'>
          <TabsTrigger
            value='form'
            className='flex items-center gap-2'
          >
            <Play className='h-4 w-4' />
            Realizar Trámite
          </TabsTrigger>
          <TabsTrigger
            value='details'
            className='flex items-center gap-2'
          >
            <FileText className='h-4 w-4' />
            Información del Trámite
          </TabsTrigger>
        </TabsList>

        <TabsContent
          value='details'
          className='mt-6'
        >
          <div className='space-y-6'>
            <TramiteDetail tramite={tramite} />

            {/* Botón para iniciar trámite */}
            <TramitesStart>
              {' '}
              <Button
                size='lg'
                onClick={handleStartTramite}
              >
                <Play className='h-5 w-5 mr-2' />
                Iniciar Trámite
              </Button>
            </TramitesStart>
          </div>
        </TabsContent>

        <TabsContent
          value='form'
          className='mt-6'
        >
          <TramiteForm
            tramite={tramite}
            onBack={handleBackToDetails}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default TramiteView;
