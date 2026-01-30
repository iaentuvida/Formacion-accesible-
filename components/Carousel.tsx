
import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { CarouselSlide } from '../types';

const SLIDES: CarouselSlide[] = [
  {
    id: 1,
    title: "Lectores de pantalla: JAWS y NVDA",
    description: "Software esencial que transforma la interfaz visual en voz o braille para una navegación total.",
    imageUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&h=500&auto=format&fit=crop",
    link: "/pagina/lectores-pantalla",
    buttonText: "Conoce los lectores de pantalla disponibles"
  },
  {
    id: 2,
    title: "IA aplicada a la Accesibilidad",
    description: "Descubre cómo los algoritmos de visión artificial y lenguaje natural potencian la independencia.",
    imageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1200&h=500&auto=format&fit=crop",
    link: "/pagina/ia-accesibilidad",
    buttonText: "Conoce más de la IA"
  },
  {
    id: 3,
    title: "Talleres de Formación Especializada",
    description: "Domina tus dispositivos con nuestros cursos prácticos diseñados para todos los niveles.",
    imageUrl: "https://picsum.photos/id/201/1200/500",
    link: "/pagina/talleres-formacion",
    buttonText: "Saber más"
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
      }, 5000);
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

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % SLIDES.length);
    setIsPlaying(false);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
    setIsPlaying(false);
  };

  return (
    <section 
      className="relative w-full overflow-hidden bg-slate-900 aspect-[21/9] min-h-[400px]" 
      aria-roledescription="carrusel" 
      aria-label="Destacados"
    >
      <div 
        className="h-full w-full relative" 
        aria-live={isPlaying ? "off" : "polite"}
      >
        {SLIDES.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
            aria-hidden={index !== currentIndex}
            role="group"
            aria-roledescription="diapositiva"
            aria-label={`${index + 1} de ${SLIDES.length}`}
          >
            <img 
              src={slide.imageUrl} 
              alt="" 
              className="w-full h-full object-cover opacity-60" 
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 bg-gradient-to-t from-slate-900/80 to-transparent">
              <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4 leading-tight drop-shadow-lg">
                {slide.title}
              </h2>
              <p className="text-lg md:text-xl text-slate-100 mb-8 max-w-2xl font-medium">
                {slide.description}
              </p>
              <Link 
                to={slide.link} 
                className="inline-block bg-blue-600 text-white px-8 py-4 rounded-lg font-bold hover:bg-blue-700 transition-all focus:ring-4 focus:ring-blue-300 border-2 border-white/20 shadow-lg"
                aria-label={slide.buttonText}
              >
                {slide.buttonText}
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-4 bg-slate-900/40 backdrop-blur-sm p-2 rounded-full">
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="p-2 text-white hover:bg-white/20 rounded-full transition-colors focus:ring-2 focus:ring-white"
          aria-label={isPlaying ? "Pausar reproducción automática" : "Activar reproducción automática"}
        >
          {isPlaying ? (
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
          ) : (
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
          )}
        </button>

        <div className="flex gap-2">
          {SLIDES.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${index === currentIndex ? 'bg-blue-500 scale-125' : 'bg-white/50 hover:bg-white/80'}`}
              aria-label={`Ir a la diapositiva ${index + 1}`}
              aria-current={index === currentIndex ? 'true' : 'false'}
            />
          ))}
        </div>
      </div>

      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 bg-slate-900/20 text-white hover:bg-slate-900/50 rounded-full transition-colors hidden md:block focus:ring-2 focus:ring-white"
        aria-label="Anterior diapositiva"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7"/></svg>
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 bg-slate-900/20 text-white hover:bg-slate-900/50 rounded-full transition-colors hidden md:block focus:ring-2 focus:ring-white"
        aria-label="Siguiente diapositiva"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>
      </button>
    </section>
  );
};

export default Carousel;
