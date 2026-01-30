
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NavItem } from '../types';

const MENU_ITEMS: NavItem[] = [
  { label: 'Inicio', path: '/' },
  { 
    label: 'Tecnologías', 
    path: '/pagina/tecnologias',
    subItems: [
      { label: 'Lectores de pantalla', path: '/pagina/lectores-pantalla' },
      { label: 'Líneas braille', path: '/pagina/lineas-braille' },
      { label: 'Magnificador de pantalla', path: '/pagina/magnificador-pantalla' }
    ]
  },
  { 
    label: 'Servicios', 
    path: '/pagina/servicios',
    subItems: [
      { label: 'Auditoría', path: '/pagina/auditoria' },
      { label: 'Formación', path: '/pagina/formacion' },
      { label: 'Adaptación', path: '/pagina/adaptacion' }
    ]
  },
  { label: 'Contacto', path: '/pagina/contacto' },
];

const Navbar: React.FC = () => {
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpenSubmenu(null);
    setIsMobileMenuOpen(false);
  }, [location]);

  const toggleSubmenu = (label: string) => {
    setOpenSubmenu(openSubmenu === label ? null : label);
  };

  const handleKeydown = (e: React.KeyboardEvent, label: string) => {
    if (e.key === 'Escape') setOpenSubmenu(null);
  };

  return (
    <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Navegación principal">
      <div className="flex justify-between h-20">
        <div className="flex items-center">
          <Link to="/" className="flex-shrink-0 flex items-center gap-2" aria-label="Inicio">
            <div className="w-10 h-10 bg-blue-700 rounded-full flex items-center justify-center text-white font-bold text-xl" aria-hidden="true">A</div>
            <span className="text-xl md:text-2xl font-bold tracking-tight text-slate-900">Formación Accesible</span>
          </Link>
        </div>

        <div className="hidden md:flex items-center space-x-4">
          <ul className="flex space-x-1 items-center">
            {MENU_ITEMS.map((item) => (
              <li key={item.label} className="relative group">
                {item.subItems ? (
                  <div className="relative">
                    <button
                      onClick={() => toggleSubmenu(item.label)}
                      onKeyDown={(e) => handleKeydown(e, item.label)}
                      aria-expanded={openSubmenu === item.label}
                      aria-haspopup="true"
                      className="px-4 py-2 text-sm font-bold text-slate-700 hover:text-blue-700 hover:bg-slate-50 rounded-md flex items-center gap-2 transition-colors border-2 border-transparent focus:border-blue-600"
                    >
                      {item.label}
                      <svg 
                        className={`w-4 h-4 text-blue-600 transition-transform stroke-2 ${openSubmenu === item.label ? 'rotate-180' : ''}`} 
                        fill="none" 
                        viewBox="0 0 24 24" 
                        stroke="currentColor" 
                        aria-hidden="true"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    {openSubmenu === item.label && (
                      <ul className="absolute left-0 mt-2 w-64 bg-white border border-slate-200 rounded-md shadow-xl py-1 z-50">
                        {item.subItems.map((sub) => (
                          <li key={sub.path}>
                            <Link
                              to={sub.path}
                              className="block px-4 py-4 text-sm font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition-colors border-l-4 border-transparent hover:border-blue-600"
                            >
                              {sub.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ) : (
                  <Link
                    to={item.path}
                    className="px-4 py-2 text-sm font-bold text-slate-700 hover:text-blue-700 hover:bg-slate-50 rounded-md transition-colors border-2 border-transparent focus:border-blue-600"
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="inline-flex items-center justify-center p-2 rounded-md text-slate-700 hover:text-blue-700 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-expanded={isMobileMenuOpen}
            aria-label="Abrir menú de navegación"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden py-4 border-t border-slate-100">
          <ul className="space-y-1">
            {MENU_ITEMS.map((item) => (
              <li key={item.label}>
                {item.subItems ? (
                  <div className="space-y-1">
                    <span className="block px-4 py-2 text-base font-bold text-blue-700 uppercase tracking-wider flex items-center gap-2">
                      {item.label}
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                    </span>
                    <ul className="pl-4 space-y-1">
                      {item.subItems.map((sub) => (
                        <li key={sub.path}>
                          <Link to={sub.path} className="block px-4 py-2 text-base font-medium text-slate-700 hover:text-blue-700 hover:bg-slate-50 rounded-md">
                            {sub.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <Link to={item.path} className="block px-4 py-2 text-base font-medium text-slate-700 hover:text-blue-700 hover:bg-slate-50 rounded-md">
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
