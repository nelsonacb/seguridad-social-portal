import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Search, FileText, Users, Clock, Shield, Eye } from 'lucide-react';
import { tramites } from '../data/tramites';
import { useAuthStore } from '../store/auth-store';

const Home = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const { isAuthenticated } = useAuthStore();
  const navigate = useNavigate();

  const filteredTramites = tramites.filter((tramite) => {
    const matchesSearch =
      tramite.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tramite.descripcion.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === 'all' || tramite.categoria === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = [
    { id: 'all', label: 'Todos', count: tramites.length },
    {
      id: 'emplantillamiento',
      label: 'Emplantillamiento',
      count: tramites.filter((t) => t.categoria === 'emplantillamiento').length,
    },
    {
      id: 'autorizacion',
      label: 'Autorización',
      count: tramites.filter((t) => t.categoria === 'autorizacion').length,
    },
    {
      id: 'pension',
      label: 'Pensiones',
      count: tramites.filter((t) => t.categoria === 'pension').length,
    },
  ];

  // Función para manejar inicio de trámite
  const handleStartTramite = (tramiteId: string, requiereAuth: boolean) => {
    if (requiereAuth && !isAuthenticated) {
      // Guarda la ruta destino en localStorage
      localStorage.setItem('redirectPath', `/tramite/${tramiteId}`);
      navigate('/auth/login');
    } else {
      navigate(`/tramite/${tramiteId}`);
    }
  };

  return (
    <div className='container mx-auto px-4 py-8'>
      {/* Hero Section */}
      <div className='text-center mb-12'>
        <h1 className='text-6xl md:text-4xl font-bold text-[var(--color-azul-oscuro)] dark:text-[var(--color-azul-claro)] mb-4'>
          Gestión eficiente de sus derechos sociales
        </h1>
        <p className='text-xl text-[var(--color-azul-oscuro)] dark:text-[var(--color-azul-claro)] mb-8 max-w-2xl mx-auto'>
          Plataforma digital para la gestión de procesos de registro primario y
          concesión de derechos de la seguridad social. Agilice sus trámites de
          manera segura y transparente.
        </p>

        {/* Search Bar */}
        <div className='max-w-md mx-auto mb-8'>
          <div className='relative'>
            <Search className='absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4' />
            <Input
              type='text'
              placeholder='Buscar trámites...'
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className='pl-10'
            />
          </div>
        </div>

        {/* Category Filters */}
        <div className='flex flex-wrap justify-center gap-2 mb-8'>
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? 'default' : 'outline'}
              onClick={() => setSelectedCategory(category.id)}
              className='text-sm dark:hover:bg-[var(--color-azul-claro)]'
            >
              {category.label} ({category.count})
            </Button>
          ))}
        </div>
      </div>

      {/* Features Section */}
      <div className='grid grid-cols-1 md:grid-cols-4 gap-6 mb-12'>
        <Card>
          <CardHeader className='text-center'>
            <FileText className='h-8 w-8 mx-auto text-primary mb-2' />
            <CardTitle className='text-lg'>Trámites Digitales</CardTitle>
          </CardHeader>
          <CardContent>
            <p className='text-sm text-muted-foreground text-center'>
              Completa tus trámites completamente en línea sin necesidad de
              visitas presenciales.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className='text-center'>
            <Clock className='h-8 w-8 mx-auto text-primary mb-2' />
            <CardTitle className='text-lg'>Disponible 24/7</CardTitle>
          </CardHeader>
          <CardContent>
            <p className='text-sm text-muted-foreground text-center'>
              Accede a los servicios en cualquier momento del día, todos los
              días del año.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className='text-center'>
            <Shield className='h-8 w-8 mx-auto text-primary mb-2' />
            <CardTitle className='text-lg'>Seguro y Confiable</CardTitle>
          </CardHeader>
          <CardContent>
            <p className='text-sm text-muted-foreground text-center'>
              Tus datos están protegidos con los más altos estándares de
              seguridad.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className='text-center'>
            <Users className='h-8 w-8 mx-auto text-primary mb-2' />
            <CardTitle className='text-lg'>Soporte Especializado</CardTitle>
          </CardHeader>
          <CardContent>
            <p className='text-sm text-muted-foreground text-center'>
              Contamos con un equipo de especialistas para ayudarte en todo
              momento.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Tramites Grid */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
        {filteredTramites.map((tramite) => (
          <Card
            key={tramite.id}
            className='hover:shadow-lg transition-shadow'
          >
            <CardHeader>
              <div className='flex justify-between items-start mb-2'>
                <Badge
                  variant={
                    tramite.categoria === 'pension' ? 'default' : 'secondary'
                  }
                >
                  {tramite.categoria === 'emplantillamiento' &&
                    'Emplantillamiento'}
                  {tramite.categoria === 'autorizacion' && 'Autorización'}
                  {tramite.categoria === 'pension' && 'Pensión'}
                </Badge>
                {!tramite.requiereAuth && (
                  <Badge
                    variant='outline'
                    className='text-xs'
                  >
                    Sin autenticación
                  </Badge>
                )}
              </div>
              <CardTitle className='text-lg'>
                <Link to={`/tramite-info/${tramite.id}`}>{tramite.titulo}</Link>
              </CardTitle>
              <CardDescription>{tramite.descripcion}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className='space-y-3'>
                <div>
                  <p className='text-sm font-medium text-foreground mb-1'>
                    Documentos requeridos:
                  </p>
                  <ul className='text-xs text-muted-foreground space-y-1'>
                    {tramite.documentosRequeridos
                      .slice(0, 2)
                      .map((doc, index) => (
                        <li key={index}>• {doc}</li>
                      ))}
                    {tramite.documentosRequeridos.length > 2 && (
                      <li>
                        • Y {tramite.documentosRequeridos.length - 2} más...
                      </li>
                    )}
                  </ul>
                </div>
              </div>
            </CardContent>
            <CardFooter className='flex flex-col gap-2'>
              <Button
                className='w-full'
                onClick={() =>
                  handleStartTramite(tramite.id, tramite.requiereAuth)
                }
              >
                Iniciar Trámite
              </Button>
              {isAuthenticated && (
                <Button
                  variant='outline'
                  asChild
                  className='w-full'
                >
                  <Link
                    to='/tramites-view'
                    className='flex items-center gap-2'
                  >
                    <Eye className='h-4 w-4' />
                    Ver Trámites
                  </Link>
                </Button>
              )}
            </CardFooter>
          </Card>
        ))}
      </div>

      {filteredTramites.length === 0 && (
        <div className='text-center py-12'>
          <p className='text-muted-foreground'>
            No se encontraron trámites que coincidan con tu búsqueda.
          </p>
        </div>
      )}
    </div>
  );
};

export default Home;
