import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Brand } from '../Brand/Brand';

const navigation = [
  { label: 'Asistente Luz', href: '#luz' },
  { label: 'Seguros ARS', href: '#insurance-emergencies' },
  { label: 'Funcionalidades', href: '#functionalities' },
  { label: 'App Móvil', href: '#pwa' },
  { label: 'Testimonios', href: '#testimonials' }
];

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Brand />

        <button
          className="menu-toggle"
          type="button"
          aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

        <nav className={`main-nav ${isMenuOpen ? 'main-nav--open' : ''}`} aria-label="Navegación principal">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={closeMenu}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a className="button button--outline-light button--small" href="#iniciar-sesion">
            Iniciar sesión
          </a>
          <a className="button button--green button--small" href="#registro">
            Registrarse
          </a>
        </div>
      </div>
    </header>
  );
}
