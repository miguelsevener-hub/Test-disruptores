'use client';

import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-white">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <Image 
            src="/logo-mds.png" 
            alt="Medicina de Salón" 
            width={120} 
            height={120}
            className="mx-auto mb-8 bg-white rounded-full p-4"
          />
          
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Descubre tu nivel de exposición<br />
            a Disruptores Endocrinos
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Están afectando la salud de tu familia ahora mismo. Este test de 10 minutos 
            identifica tus puntos críticos de exposición y te da un plan de acción inmediato.
          </p>

          <Link
            href="/intro"
            className="inline-block bg-[#F45B69] text-white px-12 py-5 rounded-xl font-bold text-xl hover:bg-[#F45B69]/90 shadow-2xl transition-all transform hover:scale-105"
          >
            Comenzar Test Gratuito
          </Link>

          <p className="text-sm text-gray-500 mt-4">
            ✓ 100% gratuito  •  ✓ Sin registros previos  •  ✓ Resultados inmediatos
          </p>
        </div>

        <div className="text-center">
          <p className="text-gray-700 font-medium mb-4">
            Más de 1.500 familias ya han mejorado su salud eliminando los disruptores endocrinos de su hogar
          </p>
        </div>
      </div>
    </div>
  );
}
