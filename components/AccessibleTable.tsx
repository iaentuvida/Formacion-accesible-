
import React from 'react';
import { TechnologyProduct } from '../types';

const PRODUCTS: TechnologyProduct[] = [
  { id: '1', name: 'JAWS for Windows', category: 'Software', price: 'Licencia variable', accessibilityFeature: 'Lectura de pantalla completa' },
  { id: '2', name: 'NVDA', category: 'Software', price: 'Donación / Gratuito', accessibilityFeature: 'Código abierto, ligero' },
  { id: '3', name: 'Focus 40 Blue', category: 'Hardware', price: '1.200€', accessibilityFeature: 'Braille de 40 celdas' },
  { id: '4', name: 'OrCam MyEye', category: 'Hardware', price: '3.500€', accessibilityFeature: 'Reconocimiento facial e IA' },
  { id: '5', name: 'ZoomText', category: 'Software', price: 'Licencia variable', accessibilityFeature: 'Ampliación y contraste' },
];

const AccessibleTable: React.FC = () => {
  return (
    <div className="overflow-x-auto my-8 border border-slate-200 rounded-lg shadow-sm">
      <table className="min-w-full divide-y divide-slate-200" aria-label="Tabla de tecnologías accesibles y sus características">
        <caption className="text-left p-4 bg-slate-50 font-semibold text-slate-700 italic border-b border-slate-200">
          Listado de herramientas tecnológicas recomendadas (2024)
        </caption>
        <thead className="bg-slate-100">
          <tr>
            <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-slate-900 uppercase tracking-wider border-b border-slate-200">
              Nombre del Producto
            </th>
            <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-slate-900 uppercase tracking-wider border-b border-slate-200">
              Categoría
            </th>
            <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-slate-900 uppercase tracking-wider border-b border-slate-200">
              Precio Estimado
            </th>
            <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-slate-900 uppercase tracking-wider border-b border-slate-200">
              Característica Principal
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-slate-200">
          {PRODUCTS.map((product) => (
            <tr key={product.id} className="hover:bg-blue-50 transition-colors">
              <th scope="row" className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-blue-800">
                {product.name}
              </th>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-700">
                {product.category}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-700">
                {product.price}
              </td>
              <td className="px-6 py-4 text-sm text-slate-700">
                {product.accessibilityFeature}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AccessibleTable;
