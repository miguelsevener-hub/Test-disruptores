'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export default function CalculandoPage() {
  const router = useRouter();

  useEffect(() => {
    // Redirect after 3 seconds
    const timer = setTimeout(() => {
      router.push('/resultado');
    }, 3000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 flex items-center justify-center p-4">
      <div className="text-center">
        <Image 
          src="/logo-mds.png" 
          alt="Medicina de Salón" 
          width={100} 
          height={100}
          className="mx-auto mb-8 animate-pulse"
        />
        
        <div className="mb-6">
          <div className="w-16 h-16 border-4 border-[#1D8A99]/20 border-t-[#1D8A99] rounded-full animate-spin mx-auto"></div>
        </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-3">
          Analizando tus respuestas...
        </h2>
        <p className="text-gray-600 text-lg">
          Generando tu perfil personalizado de exposición
        </p>

        <div className="mt-8 space-y-2 text-sm text-gray-500">
          <p className="animate-pulse">Calculando scoring por áreas</p>
          <p className="animate-pulse delay-100">Identificando tus principales riesgos</p>
          <p className="animate-pulse delay-200">Preparando acciones inmediatas</p>
        </div>
      </div>
    </div>
  );
}
