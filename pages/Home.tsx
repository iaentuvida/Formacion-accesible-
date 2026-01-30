
import React from 'react';
import Carousel from '../components/Carousel';
import AccessibleTable from '../components/AccessibleTable';

const Home: React.FC = () => {
  return (
    <article>
      <Carousel />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <header className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4">
            Tecnología Accesible para la Autonomía
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Bienvenido a Formación en accesibilidad: el punto de encuentro definitivo para usuarios de tecnología inclusiva, desarrolladores y especialistas.
          </p>
        </header>

        <section className="grid md:grid-cols-2 gap-12 items-center mb-20" aria-labelledby="intro-heading">
          <div>
            <h2 id="intro-heading" className="text-3xl font-bold text-slate-900 mb-6">¿Qué es la Tiflotecnología?</h2>
            <div className="space-y-4 text-slate-700 leading-relaxed">
              <p>
                La tiflotecnología es el conjunto de teorías, conocimientos y técnicas que permiten el aprovechamiento práctico de los conocimientos tecnológicos aplicados a las personas ciegas o con deficiencia visual.
              </p>
              <p>
                Nos esforzamos por ofrecer las últimas novedades en lectores de pantalla, terminales braille y dispositivos de reconocimiento de objetos, asegurando que la era digital sea inclusiva para todos.
              </p>
              <div className="pt-4">
                <a 
                  href="#/pagina/que-es-tiflotecnologia" 
                  className="inline-flex items-center font-bold text-blue-700 hover:text-blue-900 transition-colors group"
                >
                  Saber más sobre nuestra misión
                  <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
                </a>
              </div>
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://picsum.photos/id/119/600/400" 
              alt="Persona con discapacidad visual utilizando un teclado braille conectado a un ordenador portátil." 
              className="rounded-2xl shadow-2xl border-4 border-white"
            />
          </div>
        </section>

        <section className="mb-20" aria-labelledby="products-heading">
          <h2 id="products-heading" className="text-3xl font-bold text-slate-900 mb-8">Tecnologías Destacadas</h2>
          <p className="text-slate-600 mb-6">
            A continuación se muestra una comparativa de las soluciones tecnológicas más solicitadas en accesibilidad.
          </p>
          <AccessibleTable />
        </section>

        <section className="grid md:grid-cols-3 gap-8 mb-20" aria-labelledby="benefits-heading">
          <h2 id="benefits-heading" className="sr-only">Beneficios de nuestro servicio</h2>
          
          <div className="bg-slate-50 p-8 rounded-xl border border-slate-100 hover:border-blue-300 transition-colors">
            <div className="w-12 h-12 bg-blue-100 text-blue-700 rounded-lg flex items-center justify-center mb-4" aria-hidden="true">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A10.003 10.003 0 0012 3m0 18a10.003 10.003 0 01-8.212-4.3l.054-.09m16.318-2.04L20 19m-3.44-2.04A10.003 10.003 0 0020 12h-2"/></svg>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Asesoría Gratuita</h3>
            <p className="text-slate-600">Nuestros técnicos te ayudan a elegir la solución que mejor se adapte a tus necesidades diarias.</p>
          </div>

          <div className="bg-slate-50 p-8 rounded-xl border border-slate-100 hover:border-blue-300 transition-colors">
            <div className="w-12 h-12 bg-blue-100 text-blue-700 rounded-lg flex items-center justify-center mb-4" aria-hidden="true">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Soporte Continuo</h3>
            <p className="text-slate-600">Ofrecemos soporte técnico especializado mediante conexión remota segura a tu equipo.</p>
          </div>

          <div className="bg-slate-50 p-8 rounded-xl border border-slate-100 hover:border-blue-300 transition-colors">
            <div className="w-12 h-12 bg-blue-100 text-blue-700 rounded-lg flex items-center justify-center mb-4" aria-hidden="true">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Mantenimiento</h3>
            <p className="text-slate-600">Actualizamos tu software y revisamos tus periféricos para asegurar tu plena autonomía.</p>
          </div>
        </section>
      </div>
    </article>
  );
};

export default Home;
