import React, { useState } from 'react';
import { Button } from '../../components/ui/button';
import { ArrowLeft, Menu } from 'lucide-react';
import { Link } from 'react-router-dom';
import TramitesSidebar from '../../components/tramites/tramites-sidebar';
import TramitesTable from '../../components/tramites/tramites-table';
import { getTramitesByType } from '../../data/tramites-examples';

const TramitesViewPage: React.FC = () => {
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const tramites = getTramitesByType(selectedType as string);

  return (
    <div className='flex min-h-[calc(100vh-4rem)]'>
      <TramitesSidebar
        selectedType={selectedType}
        onTypeSelect={setSelectedType}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className='flex-1 flex flex-col'>
        <div className='p-4 border-b border-border bg-background'>
          <div className='flex items-center gap-4'>
            <Button
              variant='outline'
              size='sm'
              className='dark:hover:bg-[var(--color-azul-claro)]'
              onClick={() => setSidebarOpen(!sidebarOpen)}
              // className="lg:hidden"
            >
              <Menu className='h-4 w-4' />
            </Button>

            <Button
              variant='outline'
              className='dark:hover:bg-[var(--color-azul-claro)]'
              size='sm'
              asChild
            >
              <Link
                to='/'
                className='flex items-center gap-2'
              >
                <ArrowLeft className='h-4 w-4' />
                Volver al Inicio
              </Link>
            </Button>
          </div>
        </div>

        <div className='flex-1 p-4 overflow-auto'>
          <TramitesTable
            tramites={tramites}
            selectedType={selectedType}
          />
        </div>
      </div>
    </div>
  );
};

export default TramitesViewPage;
