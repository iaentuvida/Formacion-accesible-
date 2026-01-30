
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer role="contentinfo" className="bg-slate-900 text-white pt-16 pb-8 border-t-4 border-blue-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold" aria-hidden="true">A</div>
            <h2 className="text-xl font-bold tracking-tight">Formación Accesible</h2>
          </div>
          <p className="text-slate-300 text-sm leading-relaxed">
            Proyecto independiente para la promoción de la autonomía personal a través de la tecnología accesible. Innovando para un mundo sin barreras.
          </p>
        </div>

        <div>
          <h2 className="text-lg font-bold mb-6 border-b border-slate-700 pb-2">Enlaces de interés</h2>
          <ul className="space-y-3">
            <li><Link to="/pagina/sobre-nosotros" className="text-slate-300 hover:text-white hover:underline transition-colors focus:ring-2 focus:ring-blue-400 p-1">Sobre Nosotros</Link></li>
            <li><Link to="/pagina/actualidad" className="text-slate-300 hover:text-white hover:underline transition-colors focus:ring-2 focus:ring-blue-400 p-1">Actualidad</Link></li>
            <li><Link to="/pagina/guia-accesibilidad" className="text-slate-300 hover:text-white hover:underline transition-colors focus:ring-2 focus:ring-blue-400 p-1">Guías de Accesibilidad</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="text-lg font-bold mb-6 border-b border-slate-700 pb-2">Área Legal</h2>
          <ul className="space-y-3">
            <li><Link to="/pagina/aviso-legal" className="text-slate-300 hover:text-white hover:underline transition-colors focus:ring-2 focus:ring-blue-400 p-1">Aviso Legal</Link></li>
            <li><Link to="/pagina/privacidad" className="text-slate-300 hover:text-white hover:underline transition-colors focus:ring-2 focus:ring-blue-400 p-1">Política de Privacidad</Link></li>
            <li><Link to="/pagina/declaracion-accesibilidad" className="text-slate-300 hover:text-white hover:underline transition-colors focus:ring-2 focus:ring-blue-400 p-1 font-bold">Declaración de Accesibilidad</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="text-lg font-bold mb-6 border-b border-slate-700 pb-2">Soporte y Ayuda</h2>
          <p className="text-slate-300 text-sm mb-4">Estamos aquí para ayudarte a mejorar tu experiencia con la tecnología accesible.</p>
          <p className="text-slate-300 text-sm leading-relaxed">
            Consulta nuestras guías o utiliza el formulario de contacto para cualquier duda técnica.
          </p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 mt-12 pt-8 border-t border-slate-800 text-center">
        {/* Se mejora el contraste cambiando text-slate-400 por text-slate-100 */}
        <p className="text-slate-100 text-sm font-medium">
          &copy; 2026 - Todos los derechos reservados. Este sitio web cumple con el estándar WCAG 2.1 nivel AA.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
