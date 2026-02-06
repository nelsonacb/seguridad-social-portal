import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Sun, Moon, LogIn, UserPlus } from 'lucide-react';
import { Button } from '../ui/button';
import { useTheme } from '../../hooks/useTheme';
import { useAuthStore } from '../../store/auth-store';
import UserDropdown from '../auth/user-dropdown';
import NotificationBell from '../notifications/notification-bell';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const { isAuthenticated, loading, checkAuth } = useAuthStore();

  // Verificar autenticación al cargar el componente
  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <header className='bg-background border-b border-border sticky top-0 z-50'>
      <div className='container mx-auto px-4'>
        <div className='flex items-center justify-between h-16'>
          {/* Logo */}
          <Link
            to='/'
            className='flex items-center space-x-2'
          >
            <div className='w-8 h-8 bg-primary rounded-lg flex items-center justify-center'>
              <span className='text-primary-foreground font-bold text-sm'>
                TL
              </span>
            </div>
            <span className='font-bold text-xl text-foreground'>
              Trámites en línea
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className='hidden md:flex items-center space-x-6'>
            <Link
              to='/'
              className='text-foreground hover:text-primary transition-colors'
            >
              Inicio
            </Link>
            <Link
              to='/tramites-view'
              className='text-foreground hover:text-primary transition-colors'
            >
              Trámites
            </Link>
            <Link
              to='/ayuda'
              className='text-foreground hover:text-primary transition-colors'
            >
              Ayuda
            </Link>
            <Link
              to='/contacto'
              className='text-foreground hover:text-primary transition-colors'
            >
              Contacto
            </Link>
          </nav>

          {/* Auth & Theme Toggle */}
          <div className='flex items-center space-x-2'>
            {/* Notificaciones - Solo si está autenticado */}
            {isAuthenticated && <NotificationBell />}

            {/* Theme Toggle */}
            <Button
              variant='ghost'
              className='dark:hover:bg-[var(--color-azul-claro)]'
              size='icon'
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            >
              {theme === 'light' ? (
                <Moon className='h-5 w-5' />
              ) : (
                <Sun className='h-5 w-5' />
              )}
            </Button>

            {/* Auth Buttons or User Dropdown */}
            {!loading && (
              <>
                {isAuthenticated ? (
                  <UserDropdown />
                ) : (
                  <div className='hidden md:flex items-center space-x-2'>
                    <Button
                      size='sm'
                      asChild
                    >
                      <Link
                        to='/auth/login'
                        className='flex items-center gap-1'
                      >
                        <LogIn className='h-4 w-4' />
                        Iniciar sesión
                      </Link>
                    </Button>
                    <Button
                      size='sm'
                      asChild
                    >
                      <Link
                        to='/auth/register'
                        className='flex items-center gap-1'
                      >
                        <UserPlus className='h-4 w-4' />
                        Registrarse
                      </Link>
                    </Button>
                  </div>
                )}
              </>
            )}

            {/* Mobile Menu Button */}
            <Button
              variant='ghost'
              size='icon'
              className='md:hidden'
              onClick={toggleMenu}
            >
              {isMenuOpen ? (
                <X className='h-5 w-5' />
              ) : (
                <Menu className='h-5 w-5' />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className='md:hidden py-4 border-t border-border'>
            <nav className='flex flex-col space-y-2'>
              <Link
                to='/'
                className='text-foreground hover:text-primary transition-colors py-2'
                onClick={() => setIsMenuOpen(false)}
              >
                Inicio
              </Link>
              <Link
                to='/tramites-view'
                className='text-foreground hover:text-primary transition-colors py-2'
                onClick={() => setIsMenuOpen(false)}
              >
                Trámites
              </Link>
              <Link
                to='/ayuda'
                className='text-foreground hover:text-primary transition-colors py-2'
                onClick={() => setIsMenuOpen(false)}
              >
                Ayuda
              </Link>
              <Link
                to='/contacto'
                className='text-foreground hover:text-primary transition-colors py-2'
                onClick={() => setIsMenuOpen(false)}
              >
                Contacto
              </Link>

              {/* Auth Links for Mobile */}
              {!loading && !isAuthenticated && (
                <>
                  <div className='border-t border-border my-2 pt-2'></div>
                  <Link
                    to='/auth/login'
                    className='text-foreground hover:text-primary transition-colors py-2 flex items-center gap-2'
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <LogIn className='h-4 w-4' />
                    Iniciar sesión
                  </Link>
                  <Link
                    to='/tramite/emplantillamiento'
                    className='text-foreground hover:text-primary transition-colors py-2 flex items-center gap-2'
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <UserPlus className='h-4 w-4' />
                    Registrarse
                  </Link>
                </>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
