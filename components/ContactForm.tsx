
import React, { useState } from 'react';
/* Import Link from react-router-dom */
import { Link } from 'react-router-dom';

const ContactForm: React.FC = () => {
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    // El usuario pidió que llegue a amanager93@gmail.com
    // e.preventDefault(); 
    setStatus('success');
    setTimeout(() => setStatus('idle'), 5000);
  };

  return (
    <section className="max-w-3xl mx-auto p-8 bg-white border border-slate-200 rounded-2xl shadow-xl my-12" aria-labelledby="form-heading">
      <h2 id="form-heading" className="text-3xl font-bold text-slate-900 mb-2 text-center">Contacta con nuestros técnicos</h2>
      <p className="text-slate-600 text-center mb-10">Completa todos los campos para recibir una atención personalizada.</p>
      
      <form 
        onSubmit={handleSubmit} 
        action="mailto:amanager93@gmail.com" 
        method="post" 
        enctype="text/plain"
        className="space-y-8"
      >
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="full-name" className="block text-sm font-bold text-slate-700 mb-1">
              Nombre completo <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <input
              type="text"
              id="full-name"
              name="name"
              required
              aria-required="true"
              autoComplete="name"
              className="w-full px-4 py-3 rounded-lg border-2 border-slate-300 focus:border-blue-600 focus:ring-0 outline-none transition-all"
              placeholder="Ej: María García Pérez"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-bold text-slate-700 mb-1">
              Correo electrónico <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              aria-required="true"
              autoComplete="email"
              className="w-full px-4 py-3 rounded-lg border-2 border-slate-300 focus:border-blue-600 focus:ring-0 outline-none transition-all"
              placeholder="maria@ejemplo.com"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="phone" className="block text-sm font-bold text-slate-700 mb-1">
              Teléfono de contacto <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              required
              aria-required="true"
              autoComplete="tel"
              className="w-full px-4 py-3 rounded-lg border-2 border-slate-300 focus:border-blue-600 focus:ring-0 outline-none transition-all"
              placeholder="Ej: +34 600 000 000"
            />
          </div>

          <div>
            <label htmlFor="organization" className="block text-sm font-bold text-slate-700 mb-1">
              Empresa / Organización (Opcional)
            </label>
            <input
              type="text"
              id="organization"
              name="organization"
              autoComplete="organization"
              className="w-full px-4 py-3 rounded-lg border-2 border-slate-300 focus:border-blue-600 focus:ring-0 outline-none transition-all"
              placeholder="Nombre de tu entidad"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="user-profile" className="block text-sm font-bold text-slate-700 mb-1">
              Perfil del solicitante
            </label>
            <select
              id="user-profile"
              name="user_profile"
              className="w-full px-4 py-3 rounded-lg border-2 border-slate-300 focus:border-blue-600 focus:ring-0 outline-none transition-all"
            >
              <option value="particular">Usuario Particular</option>
              <option value="profesional">Profesional / Educador</option>
              <option value="entidad_publica">Entidad Pública</option>
              <option value="empresa_privada">Empresa Privada</option>
            </select>
          </div>

          <div>
            <label htmlFor="service-type" className="block text-sm font-bold text-slate-700 mb-1">
              Motivo de la consulta
            </label>
            <select
              id="service-type"
              name="service"
              className="w-full px-4 py-3 rounded-lg border-2 border-slate-300 focus:border-blue-600 focus:ring-0 outline-none transition-all"
            >
              <option value="general">Información General</option>
              <option value="technical">Soporte Técnico Especializado</option>
              <option value="training">Solicitud de Formación (Tiflotecnología)</option>
              <option value="audit">Auditoría de Accesibilidad Web</option>
              <option value="adaptation">Adaptación de Puesto de Trabajo</option>
            </select>
          </div>
        </div>

        <fieldset className="border-2 border-slate-100 p-4 rounded-xl">
          <legend className="text-sm font-bold text-slate-700 px-2">Método de contacto preferente</legend>
          <div className="flex flex-wrap gap-6 mt-2">
            <div className="flex items-center">
              <input id="contact-email" type="radio" name="preferred_contact" value="email" className="w-5 h-5 text-blue-600" defaultChecked />
              <label htmlFor="contact-email" className="ml-2 text-sm text-slate-700">Email</label>
            </div>
            <div className="flex items-center">
              <input id="contact-phone" type="radio" name="preferred_contact" value="phone" className="w-5 h-5 text-blue-600" />
              <label htmlFor="contact-phone" className="ml-2 text-sm text-slate-700">Llamada telefónica</label>
            </div>
            <div className="flex items-center">
              <input id="contact-whatsapp" type="radio" name="preferred_contact" value="whatsapp" className="w-5 h-5 text-blue-600" />
              <label htmlFor="contact-whatsapp" className="ml-2 text-sm text-slate-700">WhatsApp</label>
            </div>
          </div>
        </fieldset>

        <div>
          <label htmlFor="subject" className="block text-sm font-bold text-slate-700 mb-1">
            Asunto <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <input
            type="text"
            id="subject"
            name="subject"
            required
            aria-required="true"
            className="w-full px-4 py-3 rounded-lg border-2 border-slate-300 focus:border-blue-600 focus:ring-0 outline-none transition-all"
            placeholder="Resumen de tu petición"
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-bold text-slate-700 mb-1">
            Mensaje detallado
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            className="w-full px-4 py-3 rounded-lg border-2 border-slate-300 focus:border-blue-600 focus:ring-0 outline-none transition-all"
            placeholder="Explícanos tu necesidad con el mayor detalle posible..."
          ></textarea>
        </div>

        <div className="flex items-start bg-blue-50 p-4 rounded-lg">
          <input
            id="privacy"
            type="checkbox"
            required
            className="mt-1 w-5 h-5 text-blue-600 border-2 border-slate-300 rounded focus:ring-blue-500"
          />
          <label htmlFor="privacy" className="ml-3 text-sm text-slate-700 leading-snug">
            He leído y acepto la <Link to="/pagina/politica-privacidad" className="text-blue-700 underline font-bold">política de privacidad</Link>. Entiendo que mis datos serán tratados exclusivamente para gestionar esta solicitud técnica dirigida a amanager93@gmail.com.
          </label>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-700 text-white font-bold py-4 px-6 rounded-xl hover:bg-blue-800 transition-all focus:ring-4 focus:ring-blue-200 active:scale-[0.99] shadow-lg flex items-center justify-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/></svg>
          Enviar Solicitud Técnica
        </button>
      </form>

      {status === 'success' && (
        <div 
          role="alert" 
          className="mt-8 p-6 bg-green-50 border-2 border-green-200 rounded-xl text-green-900 flex items-center gap-4 animate-pulse"
        >
          <div className="bg-green-600 p-2 rounded-full text-white">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/></svg>
          </div>
          <div>
            <p className="font-bold text-lg">¡Mensaje procesado!</p>
            <p className="text-sm opacity-90">Tu solicitud se ha enviado correctamente a amanager93@gmail.com. Nos pondremos en contacto contigo lo antes posible.</p>
          </div>
        </div>
      )}
    </section>
  );
};

export default ContactForm;
