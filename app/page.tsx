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
            className="mx-auto mb-8"
          />
          
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Descubre el Nivel de Exposición<br />
            de Tu Familia a Disruptores Endocrinos
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Test científico personalizado de 10 minutos que analiza las 4 áreas 
            clave de exposición en tu hogar.
          </p>

          <Link
            href="/test"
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
            Más de 8.500 familias ya han completado el test
          </p>
        </div>
      </div>
    </div>
  );
}
