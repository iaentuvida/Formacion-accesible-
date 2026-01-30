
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
    return s.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const isContact = slug === 'contacto';

  // Lógica para determinar qué imagen mostrar según el slug
  const renderImage = () => {
    // Lista de slugs que no deben mostrar imagen
    const noImageSlugs = ['lectores-pantalla', 'magnificador-pantalla', 'formacion', 'adaptacion'];
    
    if (slug && noImageSlugs.includes(slug)) {
      return null;
    }
    
    if (slug === 'lineas-braille') {
      return (
        <figure className="my-8">
          <img 
            src="https://voshub.com/wp-content/uploads/2021/03/Focus-40-Blue-5th-Gen.jpg" 
            alt="Línea braille Focus 40 Blue de 5ª generación, dispositivo compacto con 40 celdas braille y teclado tipo Perkins." 
            className="w-full rounded-xl shadow-lg border border-slate-200" 
          />
          <figcaption className="text-sm text-slate-500 mt-2 text-center">Focus 40 Blue de 5ª generación: Estándar en conectividad braille.</figcaption>
        </figure>
      );
    }

    // Imagen por defecto para otras páginas
    return (
      <img 
        src={`https://picsum.photos/seed/${slug}/800/400`} 
        alt={`Imagen ilustrativa relacionada con ${getTitle(slug)}`} 
        className="w-full rounded-xl shadow-lg my-8" 
      />
    );
  };

  return (
    <article className="max-w-4xl mx-auto px-4 py-16">
      <nav aria-label="Migas de pan" className="mb-8">
        <ol className="flex text-sm text-slate-500">
          <li><Link to="/" className="hover:text-blue-700 underline">Inicio</Link></li>
          <li className="mx-2" aria-hidden="true">/</li>
          <li className="font-bold text-slate-900" aria-current="page">{getTitle(slug)}</li>
        </ol>
      </nav>

      <header className={`mb-12 ${!isContact ? 'border-b-2 border-slate-100 pb-8' : ''}`}>
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">
          {getTitle(slug)}
        </h1>
        <p className="text-xl text-slate-600 leading-relaxed italic">
          {isContact 
            ? "Rellena el siguiente formulario para enviarnos tu consulta directamente a nuestro correo de soporte."
            : `Sección dedicada a profundizar en "${getTitle(slug)}" dentro de nuestro ecosistema tecnológico.`}
        </p>
      </header>

      {isContact ? (
        <section className="mt-8">
          <ContactForm />
        </section>
      ) : (
        <section className="prose prose-blue lg:prose-xl text-slate-700 leading-relaxed space-y-6">
          <p>
            Usted se encuentra en la sección informativa de <strong>{getTitle(slug)}</strong>. Este contenido ha sido generado para demostrar el correcto funcionamiento de la navegación y el sistema de rutas accesible.
          </p>
          
          <h2 className="text-2xl font-bold text-slate-900 mt-12">Información Relevante</h2>
          <p>
            En el marco de nuestros proyectos de accesibilidad, esta área se centra en proporcionar documentación técnica, guías de usuario y soporte especializado. Todos los elementos mantienen un ratio de contraste adecuado para garantizar la legibilidad.
          </p>

          {renderImage()}

          <h3 className="text-xl font-bold text-slate-900">Pasos a seguir</h3>
          <ul className="list-disc pl-6 space-y-3">
            <li>Consulte nuestra sección de preguntas frecuentes para dudas rápidas.</li>
            <li>Descargue la guía de usuario en formato accesible.</li>
            <li>Contacte con un técnico especialista si requiere asistencia personalizada.</li>
          </ul>
        </section>
      )}

      <div className="mt-16 flex justify-center">
        <Link 
          to="/" 
          className="inline-flex items-center bg-slate-100 hover:bg-slate-200 text-slate-900 px-6 py-3 rounded-lg font-bold transition-all border-2 border-slate-300 focus:ring-4 focus:ring-slate-200"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18"/></svg>
          Volver al Inicio
        </Link>
      </div>
    </article>
  );
};

export default DetailPage;
