
import React from 'react';
import Carousel from '../components/Carousel';
import AccessibleTable from '../components/AccessibleTable';

const Home: React.FC = () => {
  return (
    <article>
      <Carousel />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <header className="mb-16 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight">
            Tecnología Accesible para la Autonomía
          </h1>
          <p className="text-xl md:text-2xl text-slate-700 max-w-3xl mx-auto leading-relaxed">
            Punto de encuentro especializado en tecnología inclusiva y formación técnica bajo estándares de accesibilidad universal.
          </p>
        </header>

        <section className="bg-slate-50 border-y border-slate-200 py-16 mb-20 -mx-4 px-4 sm:mx-0 sm:rounded-3xl sm:border-x" aria-labelledby="intro-heading">
          <div className="max-w-4xl mx-auto">
            <h2 id="intro-heading" className="text-3xl font-bold text-slate-900 mb-6 flex items-center gap-3">
              <svg className="w-8 h-8 text-blue-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              ¿Qué es la Tiflotecnología?
            </h2>
            <div className="space-y-6 text-lg text-slate-700 leading-relaxed">
              <p>
                La <strong className="text-slate-900">tiflotecnología</strong> es el conjunto de técnicas, conocimientos y recursos encaminados a procurar a las personas con discapacidad visual los medios oportunos para la utilización de la tecnología.
              </p>
              <p>
                Desde lectores de pantalla avanzados hasta líneas braille de última generación, nuestro objetivo es eliminar las barreras digitales y promover una inclusión real en el ámbito educativo, laboral y personal.
              </p>
              <div className="pt-4">
                <a 
                  href="#/pagina/que-es-tiflotecnologia" 
                  className="inline-flex items-center font-bold text-blue-700 hover:text-blue-900 transition-colors group underline underline-offset-8 decoration-2"
                >
                  Explorar nuestra misión completa
                  <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-20" aria-labelledby="products-heading">
          <div className="mb-8">
            <h2 id="products-heading" className="text-3xl font-bold text-slate-900 mb-4">Herramientas Recomendadas</h2>
            <p className="text-lg text-slate-600">
              Comparativa técnica de soluciones de apoyo para el acceso a la información.
            </p>
          </div>
          <AccessibleTable />
        </section>

        <section className="grid md:grid-cols-3 gap-8 mb-10" aria-labelledby="benefits-heading">
          <h2 id="benefits-heading" className="sr-only">Servicios de valor añadido</h2>
          
          <div className="bg-white p-8 rounded-2xl border-2 border-slate-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-14 h-14 bg-blue-100 text-blue-700 rounded-xl flex items-center justify-center mb-6" aria-hidden="true">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/></svg>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Consultoría Técnica</h3>
            <p className="text-slate-600 leading-relaxed font-medium">Análisis personalizado de necesidades para la elección del software y hardware más adecuado.</p>
          </div>

          <div className="bg-white p-8 rounded-2xl border-2 border-slate-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-14 h-14 bg-blue-100 text-blue-700 rounded-xl flex items-center justify-center mb-6" aria-hidden="true">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Formación a Medida</h3>
            <p className="text-slate-600 leading-relaxed font-medium">Cursos prácticos sobre lectores de pantalla, aplicaciones accesibles y configuración de sistemas.</p>
          </div>

          <div className="bg-white p-8 rounded-2xl border-2 border-slate-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-14 h-14 bg-blue-100 text-blue-700 rounded-xl flex items-center justify-center mb-6" aria-hidden="true">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Auditoría WCAG</h3>
            <p className="text-slate-600 leading-relaxed font-medium">Evaluación técnica de sitios web para asegurar el cumplimiento de los estándares internacionales.</p>
          </div>
        </section>
      </div>
    </article>
  );
};

export default Home;
