
import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { CarouselSlide } from '../types';

const SLIDES: CarouselSlide[] = [
  {
    id: 1,
    title: "Lectores de pantalla: JAWS y NVDA",
    description: "Software esencial que transforma la interfaz visual en voz o braille para una navegación total sin barreras.",
    imageUrl: "", 
    link: "/pagina/lectores-pantalla",
    buttonText: "Ver lectores disponibles"
  },
  {
    id: 2,
    title: "IA aplicada a la Accesibilidad",
    description: "Descubre cómo la visión artificial y el procesamiento de lenguaje natural potencian la independencia personal.",
    imageUrl: "",
    link: "/pagina/ia-accesibilidad",
    buttonText: "Explorar Innovaciones"
  },
  {
    id: 3,
    title: "Formación Técnica Especializada",
    description: "Domina tus dispositivos con cursos prácticos diseñados por y para usuarios de tecnología asistiva.",
    imageUrl: "",
    link: "/pagina/formacion",
    buttonText: "Consultar Catálogo"
  }
];

const Carousel: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = window.setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % SLIDES.length);
      }, 6000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPlaying]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setIsPlaying(false);
  };

  return (
    <section 
      className="relative w-full bg-slate-900 py-16 md:py-24 border-b-8 border-blue-700" 
      aria-roledescription="carrusel" 
      aria-label="Contenido destacado"
    >
      <div 
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" 
        aria-live={isPlaying ? "off" : "polite"}
      >
        {SLIDES.map((slide, index) => (
          <div
            key={slide.id}
            className={`transition-all duration-500 ${index === currentIndex ? 'block' : 'hidden'}`}
            aria-hidden={index !== currentIndex}
            role="group"
            aria-roledescription="diapositiva"
            aria-label={`${index + 1} de ${SLIDES.length}`}
          >
            <div className="flex flex-col items-start max-w-4xl">
              <span className="text-blue-500 font-bold uppercase tracking-widest mb-4 block text-sm md:text-base" aria-hidden="true">
                Destacado {index + 1} de {SLIDES.length}
              </span>
              <h2 className="text-4xl md:text-7xl font-black text-white mb-6 leading-tight">
                {slide.title}
              </h2>
              <p className="text-xl md:text-2xl text-slate-300 mb-10 leading-relaxed font-medium">
                {slide.description}
              </p>
              <Link 
                to={slide.link} 
                className="inline-flex items-center bg-blue-600 text-white px-10 py-5 rounded-2xl font-black hover:bg-blue-700 transition-all focus:ring-4 focus:ring-blue-400 border-2 border-blue-500 shadow-2xl text-lg md:text-xl"
                aria-label={slide.buttonText}
              >
                {slide.buttonText}
                <svg className="w-6 h-6 ml-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 flex items-center gap-6">
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="p-3 text-white hover:bg-white/10 rounded-xl transition-colors focus:ring-2 focus:ring-blue-400 border border-white/20"
          aria-label={isPlaying ? "Pausar carrusel" : "Activar carrusel"}
        >
          {isPlaying ? (
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
          ) : (
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
          )}
        </button>

        <div className="flex gap-3">
          {SLIDES.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`h-3 rounded-full transition-all ${index === currentIndex ? 'bg-blue-500 w-12' : 'bg-white/30 w-3 hover:bg-white/50'}`}
              aria-label={`Ir a diapositiva ${index + 1}`}
              aria-current={index === currentIndex ? 'true' : 'false'}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Carousel;
