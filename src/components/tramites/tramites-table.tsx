import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';
import {
  Search,
  Filter,
  Eye,
  Download,
  MoreHorizontal,
  Calendar,
  User,
  FileText,
  Clock,
} from 'lucide-react';
import {
  getStatusColor,
  getStatusText,
  getPriorityColor,
  getPriorityText,
} from '../../data/tramites-examples';
import type { TramitesTableProps } from '@/interfaces';

const TramitesTable: React.FC<TramitesTableProps> = ({
  tramites,
  selectedType,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');

  const filteredTramites = tramites.filter((tramite) => {
    const matchesSearch =
      tramite.applicantName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tramite.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tramite.applicantEmail.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === 'all' || tramite.status === statusFilter;
    const matchesPriority =
      priorityFilter === 'all' || tramite.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getTitle = () => {
    if (selectedType === null) {
      return 'Todos los Trámites';
    }
    const tramite = tramites.find((t) => t.tramiteId === selectedType);
    return tramite ? `Trámites de ${tramite.tramiteName}` : 'Trámites';
  };

  return (
    <div className='space-y-4'>
      {/* Header */}
      <div className='flex flex-col gap-4 md:flex-row md:items-center md:justify-between'>
        <div>
          <h1 className='text-2xl font-bold'>{getTitle()}</h1>
          <p className='text-muted-foreground'>
            {filteredTramites.length} de {tramites.length} trámites
          </p>
        </div>
      </div>

      {/* Estadísticas */}
      {filteredTramites.length > 0 && (
        <div className='grid grid-cols-2 md:grid-cols-4 gap-4 pt-4'>
          <div className='bg-muted/50 rounded-lg p-3'>
            <div className='text-sm text-muted-foreground'>Total</div>
            <div className='text-2xl font-bold'>{filteredTramites.length}</div>
          </div>
          <div className='bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-3'>
            <div className='text-sm text-muted-foreground'>Pendientes</div>
            <div className='text-2xl font-bold text-yellow-600'>
              {filteredTramites.filter((t) => t.status === 'pendiente').length}
            </div>
          </div>
          <div className='bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3'>
            <div className='text-sm text-muted-foreground'>En Revisión</div>
            <div className='text-2xl font-bold text-blue-600'>
              {
                filteredTramites.filter((t) => t.status === 'en_revision')
                  .length
              }
            </div>
          </div>
          <div className='bg-green-50 dark:bg-green-900/20 rounded-lg p-3'>
            <div className='text-sm text-muted-foreground'>Completados</div>
            <div className='text-2xl font-bold text-green-600'>
              {
                filteredTramites.filter(
                  (t) => t.status === 'completado' || t.status === 'aprobado',
                ).length
              }
            </div>
          </div>
        </div>
      )}

      {/* Filtros */}
      <div className='flex flex-col gap-4 md:flex-row md:items-center'>
        <div className='relative flex-1 max-w-sm'>
          <Search className='absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground' />
          <Input
            placeholder='Buscar por nombre, ID o email...'
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className='pl-10'
          />
        </div>

        <div className='flex gap-2'>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant='outline'
                size='sm'
                className='dark:hover:bg-[var(--color-azul-claro)]'
              >
                <Filter className='h-4 w-4 mr-2' />
                Estado
                {statusFilter !== 'all' && (
                  <Badge
                    variant='secondary'
                    className='ml-2'
                  >
                    1
                  </Badge>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onClick={() => setStatusFilter('all')}>
                Todos los estados
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setStatusFilter('pendiente')}>
                Pendiente
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setStatusFilter('en_revision')}>
                En Revisión
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setStatusFilter('aprobado')}>
                Aprobado
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setStatusFilter('rechazado')}>
                Rechazado
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setStatusFilter('completado')}>
                Completado
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant='outline'
                size='sm'
                className='dark:hover:bg-[var(--color-azul-claro)]'
              >
                <Filter className='h-4 w-4 mr-2' />
                Prioridad
                {priorityFilter !== 'all' && (
                  <Badge
                    variant='secondary'
                    className='ml-2'
                  >
                    1
                  </Badge>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onClick={() => setPriorityFilter('all')}>
                Todas las prioridades
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setPriorityFilter('alta')}>
                Alta
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setPriorityFilter('media')}>
                Media
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setPriorityFilter('baja')}>
                Baja
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Tabla */}
      <div className='border rounded-lg'>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Solicitante</TableHead>
              <TableHead>Tipo de Trámite</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead>Prioridad</TableHead>
              <TableHead>Fecha de Envío</TableHead>
              <TableHead>Última Actualización</TableHead>
              <TableHead>Documentos</TableHead>
              <TableHead className='text-right'>Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredTramites.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={9}
                  className='text-center py-8'
                >
                  <div className='flex flex-col items-center gap-2'>
                    <FileText className='h-8 w-8 text-muted-foreground' />
                    <p className='text-muted-foreground'>
                      {searchTerm ||
                      statusFilter !== 'all' ||
                      priorityFilter !== 'all'
                        ? 'No se encontraron trámites con los filtros aplicados'
                        : 'No hay trámites disponibles'}
                    </p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              filteredTramites.map((tramite) => (
                <TableRow key={tramite.id}>
                  <TableCell className='font-medium'>
                    <div className='flex items-center gap-2'>
                      <span>{tramite.id}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className='font-medium'>{tramite.applicantName}</div>
                      <div className='text-sm text-muted-foreground'>
                        {tramite.applicantEmail}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className='font-medium'>{tramite.tramiteName}</div>
                      <div className='text-sm text-muted-foreground'>
                        {tramite.tramiteType}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(tramite.status)}>
                      {getStatusText(tramite.status)}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge className={getPriorityColor(tramite.priority)}>
                      {getPriorityText(tramite.priority)}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className='flex items-center gap-1 text-sm'>
                      <Calendar className='h-3 w-3' />
                      {formatDate(tramite.submissionDate)}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className='flex items-center gap-1 text-sm'>
                      <Clock className='h-3 w-3' />
                      {formatDate(tramite.lastUpdate)}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className='flex items-center gap-1'>
                      <FileText className='h-3 w-3' />
                      <span className='text-sm'>
                        {tramite.documents.length}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className='text-right'>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant='ghost'
                          size='sm'
                        >
                          <MoreHorizontal className='h-4 w-4' />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align='end'>
                        <DropdownMenuItem>
                          <Eye className='h-4 w-4 mr-2' />
                          Ver Detalles
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Download className='h-4 w-4 mr-2' />
                          Descargar Documentos
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <User className='h-4 w-4 mr-2' />
                          Contactar Solicitante
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default TramitesTable;
