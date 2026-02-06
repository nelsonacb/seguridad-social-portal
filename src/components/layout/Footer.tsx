import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className='bg-muted border-t border-border'>
      <div className='container mx-auto px-8 py-8'>
        <div className='grid grid-cols-1 md:grid-cols-4 gap-8'>
          {/* Logo y descripción */}
          <div className='col-span-1 md:col-span-2'>
            <div className='flex items-center space-x-2 mb-4'>
              <div className='w-8 h-8 bg-primary rounded-lg flex items-center justify-center'>
                <span className='text-primary-foreground font-bold text-sm'>
                  TL
                </span>
              </div>
              <span className='font-bold text-xl text-foreground'>
                Trámites en línea
              </span>
            </div>
            <p className='text-muted-foreground mb-4'>
              Portal oficial para la gestión electrónica de trámites de
              seguridad social. Simplificamos los procesos para brindar un mejor
              servicio a los ciudadanos.
            </p>
            <div className='text-sm text-muted-foreground'>
              <p>© 2026 Sistema de Trámites en línea</p>
              <p>Ministerio de Trabajo y Seguridad Social</p>
            </div>
          </div>

          {/* Enlaces rápidos */}
          <div>
            <h3 className='font-semibold text-foreground mb-4'>
              Enlaces Rápidos
            </h3>
            <ul className='space-y-2 text-sm'>
              <li>
                <Link
                  to='/'
                  className='text-muted-foreground hover:text-primary transition-colors'
                >
                  Inicio
                </Link>
              </li>
              <li>
                <Link
                  to='/tramites'
                  className='text-muted-foreground hover:text-primary transition-colors'
                >
                  Todos los Trámites
                </Link>
              </li>
              <li>
                <Link
                  to='/ayuda'
                  className='text-muted-foreground hover:text-primary transition-colors'
                >
                  Centro de Ayuda
                </Link>
              </li>
              <li>
                <Link
                  to='/estado-tramite'
                  className='text-muted-foreground hover:text-primary transition-colors'
                >
                  Estado de Trámite
                </Link>
              </li>
            </ul>
          </div>

          {/* Información de contacto */}
          <div>
            <h3 className='font-semibold text-foreground mb-4'>Contacto</h3>
            <ul className='space-y-2 text-sm text-muted-foreground'>
              <li>📞 Línea de Ayuda: 7-830-0000</li>
              <li>📧 tramites@mtss.gob.cu</li>
              <li>🕒 Lun - Vie: 8:00 AM - 5:00 PM</li>
              <li>📍 Calle 23 No. 171, Vedado, La Habana</li>
            </ul>
          </div>
        </div>

        <div className='border-t border-border mt-8 pt-8 text-center'>
          <div className='flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0'>
            <div className='text-sm text-muted-foreground'>
              <Link
                to='/privacidad'
                className='hover:text-primary transition-colors mr-4'
              >
                Política de Privacidad
              </Link>
              <Link
                to='/terminos'
                className='hover:text-primary transition-colors mr-4'
              >
                Términos de Uso
              </Link>
              <Link
                to='/accesibilidad'
                className='hover:text-primary transition-colors'
              >
                Accesibilidad
              </Link>
            </div>
            <div className='text-sm text-muted-foreground'>
              Desarrollado con ❤️ para el pueblo cubano
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
