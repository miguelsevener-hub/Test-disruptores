'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export default function EmailPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !email.includes('@')) {
      setError('Por favor introduce un email válido');
      return;
    }

    setLoading(true);

    try {
      // Get test result from session
      const resultStr = sessionStorage.getItem('testResult');
      if (!resultStr) {
        throw new Error('No se encontró el resultado del test');
      }

      const result = JSON.parse(resultStr);

      // Prepare tags for ConvertKit
      const tags = [
        'Test_Completado',
        `Exposicion_${result.exposureLevel}`,
        `Perfil_${result.profile.situation}`,
      ];

      result.topRisks.forEach((risk: any) => {
        tags.push(`Riesgo_${risk.area}_${risk.level}`);
      });

      // Send to ConvertKit
      const response = await fetch('/api/convertkit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          firstName: name,
          tags,
          fields: {
            scoring_global: result.scores.global,
            scoring_cocina: result.scores.cocina,
            scoring_cosmetica: result.scores.cosmetica,
            scoring_agua: result.scores.agua,
            scoring_entorno: result.scores.entorno,
          },
        }),
      });

      if (!response.ok) {
        throw new Error('Error al enviar el email');
      }

      // Store email for result page
      sessionStorage.setItem('userEmail', email);
      sessionStorage.setItem('userName', name);

      // Redirect to calculating page
      router.push('/calculando');
    } catch (err) {
      console.error(err);
      setError('Hubo un error. Por favor intenta de nuevo.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 flex items-center justify-center p-4">
      <div className="max-w-lg w-full">
        <div className="text-center mb-8">
          <Image 
            src="/logo-mds.png" 
            alt="Medicina de Salón" 
            width={80} 
            height={80}
            className="mx-auto mb- bg-white rounded-full p-4 6"
          />
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Introduce tu email para ver tus resultados
          </h1>
          <p className="text-gray-600">
            Recibirás tu perfil personalizado de exposición y plan de acción inmediata.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
              Nombre (opcional)
            </label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Tu nombre"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#1D8A99] focus:outline-none transition-colors text-gray-900"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
              Email *
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tu@email.com"
              required
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-[#1D8A99] focus:outline-none transition-colors text-gray-900"
            />
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className={`
              w-full py-4 rounded-xl font-semibold text-lg transition-all
              ${loading
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-[#F45B69] text-white hover:bg-[#F45B69]/90 shadow-lg'
              }
            `}
          >
            {loading ? 'Enviando...' : 'Ver Mis Resultados'}
          </button>
        </form>

        <div className="mt-6 flex items-start gap-3 text-sm text-gray-600 bg-gray-50 p-4 rounded-xl">
          <svg className="w-5 h-5 text-[#1D8A99] flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
          </svg>
          <div>
            <p className="font-medium text-gray-900 mb-1">Respetamos tu privacidad</p>
            <p>
              Tu email solo se usa para enviarte el resultado personalizado. 
              Puedes darte de baja en cualquier momento.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
