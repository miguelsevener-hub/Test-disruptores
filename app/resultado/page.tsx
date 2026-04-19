'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { motion, useAnimation } from 'framer-motion';
import { TestResult } from '@/types/test';

export default function ResultadoPage() {
  const router = useRouter();
  const [result, setResult] = useState<TestResult | null>(null);
  const [userName, setUserName] = useState('');
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    const resultStr = sessionStorage.getItem('testResult');
    const name = sessionStorage.getItem('userName');
    
    if (!resultStr) {
      router.push('/test');
      return;
    }

    const parsedResult = JSON.parse(resultStr);
    setResult(parsedResult);
    setUserName(name || '');

    // Animar contador de score global
    let start = 0;
    const end = parsedResult.scores.global;
    const duration = 1500; // 1.5 segundos
    const increment = end / (duration / 16); // 60fps

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setAnimatedScore(end);
        clearInterval(timer);
      } else {
        setAnimatedScore(start);
      }
    }, 16);

    return () => clearInterval(timer);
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
        {/* Header con fade in */}
        <motion.div 
          className="text-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Image 
            src="/logo-mds.png" 
            alt="Medicina de Salón" 
            width={80} 
            height={80}
            className="mx-auto mb-4 bg-white rounded-full p-4"
          />
          <h1 className="text-3xl font-bold text-gray-900">
            Tu Perfil de Exposición a Disruptores Endocrinos
          </h1>
        </motion.div>

        {/* Profile Card con animación */}
        <motion.div 
          className="bg-white rounded-2xl shadow-lg p-8 mb-6"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="mb-6">
            <p className="text-sm font-medium text-gray-600 mb-1">TU PERFIL</p>
            <h2 className="text-2xl font-bold text-gray-900">
              {getProfileName(result.profile.situation)}
            </h2>
          </div>

          {/* Global Score con contador animado */}
          <div className="mb-8">
            <div className="flex items-baseline gap-3 mb-2">
              <p className="text-sm font-medium text-gray-600">EXPOSICIÓN GLOBAL</p>
              <motion.span 
                className={`text-4xl font-bold ${getExposureColor(result.exposureLevel)}`}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, delay: 0.5 }}
              >
                {animatedScore.toFixed(1)}/10
              </motion.span>
              <span className={`text-xl font-bold ${getExposureColor(result.exposureLevel)}`}>
                {getExposureText(result.exposureLevel)}
              </span>
            </div>
            
            {/* Barra de progreso animada */}
            <div className="w-full bg-gray-200 rounded-full h-4">
              <motion.div
                className={`h-4 rounded-full ${
                  result.exposureLevel === 'alta' ? 'bg-red-500' :
                  result.exposureLevel === 'media' ? 'bg-orange-500' :
                  'bg-green-500'
                }`}
                initial={{ width: 0 }}
                animate={{ width: `${(result.scores.global / 10) * 100}%` }}
                transition={{ duration: 1.5, delay: 0.3 }}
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
                <motion.div
                  key={risk.area}
                  className={`border-2 rounded-xl p-5 ${getLevelColor(risk.level)}`}
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 + (index * 0.2) }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <motion.span 
                        className="text-2xl"
                        initial={{ scale: 0 }}
                        animate={{ scale: [0, 1.2, 1] }}
                        transition={{ duration: 0.5, delay: 0.8 + (index * 0.2) }}
                      >
                        {getLevelIcon(risk.level)}
                      </motion.span>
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

                  {/* Barra de progreso por área */}
                  <div className="w-full bg-white/50 rounded-full h-2 mb-3">
                    <motion.div
                      className={`h-2 rounded-full ${
                        risk.level === 'critico' ? 'bg-red-500' :
                        risk.level === 'alto' ? 'bg-orange-500' :
                        'bg-yellow-500'
                      }`}
                      initial={{ width: 0 }}
                      animate={{ width: `${(risk.score / 10) * 100}%` }}
                      transition={{ duration: 1, delay: 0.9 + (index * 0.3) }}
                    />
                  </div>

                  {risk.detections.length > 0 && (
                    <div>
                      <p className="text-sm font-semibold mb-2">Detectamos:</p>
                      <ul className="space-y-1">
                        {risk.detections.map((detection, i) => (
                          <motion.li 
                            key={i} 
                            className="text-sm flex items-start gap-2"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, delay: 1.2 + (index * 0.3) + (i * 0.1) }}
                          >
                            <span>•</span>
                            <span>{detection}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Immediate Actions */}
        <motion.div 
          className="bg-white rounded-2xl shadow-lg p-8 mb-6"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.5 }}
        >
          <h3 className="text-xl font-bold text-gray-900 mb-4">
            TUS 3 ACCIONES INMEDIATAS
          </h3>
          
          <div className="space-y-4">
            {result.immediateActions.map((action, index) => (
              <motion.div
                key={action.priority}
                className="flex gap-4 items-start p-4 bg-gray-50 rounded-xl"
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 1.7 + (index * 0.2) }}
                whileHover={{ scale: 1.02 }}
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
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA con animación pulse */}
        <motion.div 
          className="text-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 2.3 }}
        >
          <motion.button
            onClick={() => router.push('/engagement')}
            className="bg-[#F45B69] text-white px-12 py-5 rounded-xl font-bold text-lg shadow-xl"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            animate={{ 
              boxShadow: [
                "0 10px 30px rgba(244, 91, 105, 0.3)",
                "0 10px 40px rgba(244, 91, 105, 0.5)",
                "0 10px 30px rgba(244, 91, 105, 0.3)"
              ]
            }}
            transition={{ 
              boxShadow: { duration: 2, repeat: Infinity }
            }}
          >
            Accede al Protocolo Completo
          </motion.button>
          <p className="text-sm text-gray-600 mt-4">
            Descuento exclusivo del 30% válido 48h por hacer el test
          </p>
        </motion.div>
      </div>
    </div>
  );
}
