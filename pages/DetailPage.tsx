
import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import ContactForm from '../components/ContactForm';

const DetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  
  const getTitle = (s: string | undefined) => {
    if (!s) return "Página de Detalle";
    if (s === 'contacto') return "Contacto y Soporte";
    if (s === 'lectores-pantalla') return "Lectores de pantalla";
    if (s === 'lineas-braille') return "Líneas braille";
    if (s === 'magnificador-pantalla') return "Magnificador de pantalla";
    if (s === 'auditoria') return "Servicio de Auditoría";
    if (s === 'formacion') return "Servicio de Formación";
    if (s === 'adaptacion') return "Servicio de Adaptación";
    if (s === 'sobre-nosotros') return "Sobre Nosotros";
    if (s === 'actualidad') return "Actualidad y Noticias";
    if (s === 'guia-accesibilidad') return "Guías de Accesibilidad";
    if (s === 'aviso-legal') return "Aviso Legal";
    if (s === 'privacidad') return "Política de Privacidad";
    if (s === 'declaracion-accesibilidad') return "Declaración de Accesibilidad";
    return s.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const isContact = slug === 'contacto';

  return (
    <article className="max-w-4xl mx-auto px-4 py-16">
      <nav aria-label="Migas de pan" className="mb-12">
        <ol className="flex text-sm font-medium text-slate-500">
          <li><Link to="/" className="text-blue-700 hover:text-blue-900 underline decoration-2 underline-offset-4">Inicio</Link></li>
          <li className="mx-3" aria-hidden="true">/</li>
          <li className="text-slate-900" aria-current="page">{getTitle(slug)}</li>
        </ol>
      </nav>

      <header className={`mb-16 ${!isContact ? 'border-b-4 border-blue-600 pb-10' : ''}`}>
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
          {getTitle(slug)}
        </h1>
        <p className="text-xl md:text-2xl text-slate-600 leading-relaxed font-medium italic">
          {isContact 
            ? "Centro de atención técnica y soporte especializado."
            : `Información técnica detallada sobre ${getTitle(slug)}.`}
        </p>
      </header>

      {isContact ? (
        <section className="mt-8">
          <ContactForm />
        </section>
      ) : (
        <section className="prose prose-slate prose-lg lg:prose-xl max-w-none text-slate-700 leading-relaxed space-y-8">
          <div className="bg-blue-50 border-l-8 border-blue-600 p-8 rounded-r-2xl mb-12">
            <p className="text-blue-900 font-bold text-xl mb-2">Información de la sección</p>
            <p className="text-blue-800 text-lg">
              Estás consultando la ficha técnica de <strong>{getTitle(slug)}</strong>. Este espacio ofrece una visión profunda sobre los beneficios y la implementación de esta solución dentro de un entorno accesible.
            </p>
          </div>

          {slug === 'lineas-braille' && (
            <figure className="my-12 not-prose">
              <div className="overflow-hidden rounded-3xl border-2 border-slate-100 shadow-2xl bg-white">
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Braille_Display_Focus_40_Blue.jpg/1024px-Braille_Display_Focus_40_Blue.jpg" 
                  alt="Fotografía de una línea braille modelo Focus 40 Blue. Se muestra un dispositivo rectangular negro con 40 celdas de puntos braille en relieve y botones de navegación azules. Un dedo índice toca suavemente los puntos para leer el contenido táctil." 
                  className="w-full h-auto object-cover"
                />
                <figcaption className="p-6 bg-slate-50 text-slate-700 text-base font-medium border-t border-slate-100 flex items-center gap-3">
                  <svg className="w-5 h-5 text-blue-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/><path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd"/></svg>
                  Dispositivo Focus 40: Ejemplo de terminal braille para la lectura táctil en tiempo real.
                </figcaption>
              </div>
            </figure>
          )}
          
          <h2 className="text-3xl font-bold text-slate-900 pt-8">Contexto y Relevancia</h2>
          <p>
            En el desarrollo de ecosistemas digitales inclusivos, {getTitle(slug).toLowerCase()} juega un papel fundamental. Garantizar que cada usuario, independientemente de sus capacidades sensoriales, pueda interactuar con la información es nuestra prioridad máxima.
          </p>

          <h2 className="text-3xl font-bold text-slate-900 pt-8">Especificaciones Técnicas</h2>
          <p>
            Todos los servicios y herramientas aquí descritos cumplen estrictamente con las pautas de accesibilidad para el contenido web (WCAG) 2.1 en su nivel AA. Esto incluye:
          </p>
          <ul className="list-disc pl-8 space-y-4 marker:text-blue-600">
            <li><strong>Perceptibilidad:</strong> Contenidos claros y diferenciables.</li>
            <li><strong>Operatividad:</strong> Navegación completa mediante teclado y ayudas técnicas.</li>
            <li><strong>Comprensibilidad:</strong> Estructura lógica y lenguaje claro.</li>
            <li><strong>Robustez:</strong> Compatibilidad con una amplia gama de agentes de usuario y productos de apoyo.</li>
          </ul>

          <div className="mt-12 p-8 bg-slate-900 text-white rounded-2xl shadow-xl">
            <h3 className="text-2xl font-bold mb-4 flex items-center gap-3">
              <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
              Próximos pasos recomendados
            </h3>
            <div className="grid sm:grid-cols-2 gap-6 mt-6">
              <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                <p className="font-bold text-blue-400 mb-2">Documentación</p>
                <p className="text-sm text-slate-300">Descarga la guía técnica completa en formato PDF accesible o ePub.</p>
              </div>
              <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                <p className="font-bold text-blue-400 mb-2">Asistencia</p>
                <p className="text-sm text-slate-300">Solicita una demostración remota con uno de nuestros técnicos titulados.</p>
              </div>
            </div>
          </div>
        </section>
      )}

      <div className="mt-20 flex justify-center border-t border-slate-200 pt-10">
        <Link 
          to="/" 
          className="inline-flex items-center bg-slate-900 text-white hover:bg-slate-800 px-8 py-4 rounded-xl font-bold transition-all border-2 border-slate-900 focus:ring-4 focus:ring-blue-300 shadow-lg text-lg"
        >
          <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>
          Volver a la página principal
        </Link>
      </div>
    </article>
  );
};

export default DetailPage;
