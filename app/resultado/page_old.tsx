'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { TestResult } from '@/types/test';

export default function ResultadoPage() {
  const router = useRouter();
  const [result, setResult] = useState<TestResult | null>(null);
  const [userName, setUserName] = useState('');

  useEffect(() => {
    const resultStr = sessionStorage.getItem('testResult');
    const name = sessionStorage.getItem('userName');
    
    if (!resultStr) {
      router.push('/test');
      return;
    }

    setResult(JSON.parse(resultStr));
    setUserName(name || '');
  }, [router]);

  if (!result) {
    return <div className="min-h-screen flex items-center justify-center">Cargando...</div>;
  }

  const getProfileName = (situation: string) => {
    const profiles: Record<string, string> = {
      embarazada: 'Embarazada',
      lactancia: 'Mamá en lactancia',
      bebe_0_12: 'Familia con bebé 0-12 meses',
      nino_1_3: 'Familia con niño 1-3 años',
      nino_3_6: 'Familia con niño 3-6 años',
      nino_6_plus: 'Familia con niño 6+ años',
      planeando: 'Planeando embarazo',
      sin_hijos: 'Prevención sin hijos',
    };
    return profiles[situation] || 'Tu perfil';
  };

  const getLevelColor = (level: string) => {
    if (level === 'critico') return 'text-red-600 bg-red-50 border-red-200';
    if (level === 'alto') return 'text-orange-600 bg-orange-50 border-orange-200';
    return 'text-yellow-600 bg-yellow-50 border-yellow-200';
  };

  const getLevelIcon = (level: string) => {
    if (level === 'critico') return '🔴';
    if (level === 'alto') return '🟠';
    return '🟡';
  };

  const getAreaName = (area: string) => {
    const names: Record<string, string> = {
      cocina: 'COCINA',
      cosmetica: 'COSMÉTICA',
      agua: 'AGUA',
      entorno: 'ENTORNO',
    };
    return names[area] || area.toUpperCase();
  };

  const getExposureText = (level: string) => {
    if (level === 'alta') return 'ALTA';
    if (level === 'media') return 'MEDIA-ALTA';
    return 'BAJA';
  };

  const getExposureColor = (level: string) => {
    if (level === 'alta') return 'text-red-600';
    if (level === 'media') return 'text-orange-600';
    return 'text-green-600';
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <Image 
            src="/logo-mds.png" 
            alt="Medicina de Salón" 
            width={80} 
            height={80}
            className="mx-auto mb- bg-white rounded-full p-4 4"
          />
          <h1 className="text-3xl font-bold text-gray-900">
            Tu Perfil de Exposición
          </h1>
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-6">
          <div className="mb-6">
            <p className="text-sm font-medium text-gray-600 mb-1">TU PERFIL</p>
            <h2 className="text-2xl font-bold text-gray-900">
              {getProfileName(result.profile.situation)}
            </h2>
          </div>

          {/* Global Score */}
          <div className="mb-8">
            <div className="flex items-baseline gap-3 mb-2">
              <p className="text-sm font-medium text-gray-600">EXPOSICIÓN GLOBAL</p>
              <span className={`text-4xl font-bold ${getExposureColor(result.exposureLevel)}`}>
                {result.scores.global.toFixed(1)}/10
              </span>
              <span className={`text-xl font-bold ${getExposureColor(result.exposureLevel)}`}>
                {getExposureText(result.exposureLevel)}
              </span>
            </div>
            
            {/* Visual gauge */}
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div
                className={`h-4 rounded-full transition-all duration-1000 ${
                  result.exposureLevel === 'alta' ? 'bg-red-500' :
                  result.exposureLevel === 'media' ? 'bg-orange-500' :
                  'bg-green-500'
                }`}
                style={{ width: `${(result.scores.global / 10) * 100}%` }}
              />
            </div>
          </div>

          {/* Top 3 Risk Areas */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              TUS 3 ÁREAS DE MAYOR RIESGO
            </h3>
            
            <div className="space-y-4">
              {result.topRisks.map((risk, index) => (
                <div
                  key={risk.area}
                  className={`border-2 rounded-xl p-5 ${getLevelColor(risk.level)}`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{getLevelIcon(risk.level)}</span>
                      <div>
                        <p className="font-bold text-lg">
                          {getAreaName(risk.area)} - {risk.score.toFixed(1)}/10
                        </p>
                        <p className="text-sm uppercase font-semibold">
                          {risk.level}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Progress bar */}
                  <div className="w-full bg-white/50 rounded-full h-2 mb-3">
                    <div
                      className={`h-2 rounded-full ${
                        risk.level === 'critico' ? 'bg-red-500' :
                        risk.level === 'alto' ? 'bg-orange-500' :
                        'bg-yellow-500'
                      }`}
                      style={{ width: `${(risk.score / 10) * 100}%` }}
                    />
                  </div>

                  {risk.detections.length > 0 && (
                    <div>
                      <p className="text-sm font-semibold mb-2">Detectamos:</p>
                      <ul className="space-y-1">
                        {risk.detections.map((detection, i) => (
                          <li key={i} className="text-sm flex items-start gap-2">
                            <span>•</span>
                            <span>{detection}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Immediate Actions */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">
            TUS 3 ACCIONES INMEDIATAS
          </h3>
          
          <div className="space-y-4">
            {result.immediateActions.map((action) => (
              <div
                key={action.priority}
                className="flex gap-4 items-start p-4 bg-gray-50 rounded-xl"
              >
                <div className="flex-shrink-0 w-8 h-8 bg-[#F45B69] text-white rounded-full flex items-center justify-center font-bold">
                  {action.priority}
                </div>
                <div>
                  <p className="font-semibold text-sm text-[#1D8A99] mb-1">
                    {action.area}
                  </p>
                  <p className="text-gray-900">
                    {action.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <button
            onClick={() => router.push('/engagement')}
            className="bg-[#F45B69] text-white px-12 py-5 rounded-xl font-bold text-lg hover:bg-[#F45B69]/90 shadow-xl transition-all transform hover:scale-105"
          >
            Descarga Tu Plan Completo
          </button>
          <p className="text-sm text-gray-600 mt-4">
            Accede al protocolo completo para reducir tu exposición
          </p>
        </div>
      </div>
    </div>
  );
}
