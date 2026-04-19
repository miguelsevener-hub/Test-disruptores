'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

const COURSE_URL = 'https://www.medicinadesalon.com/products/courses/Disruptores';
const PRECIO_NORMAL = 69.90;
const PRECIO_DESCUENTO = 48.93; // 30% off

export default function EngagementPage() {
  const [currentScreen, setCurrentScreen] = useState(0);
  const [timeLeft, setTimeLeft] = useState(48 * 60 * 60); // 48 horas en segundos

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => prev > 0 ? prev - 1 : 0);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const hours = Math.floor(timeLeft / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);

  const screens = [
    // Screen 1: CONSECUENCIAS (no números abstractos)
    {
      title: 'Lo que está en juego',
      subtitle: 'Los disruptores endocrinos no son abstractos. Tienen consecuencias reales.',
      content: (
        <div className="space-y-6">
          <div className="bg-red-50 border-2 border-red-200 p-6 rounded-2xl">
            <h3 className="font-bold text-xl text-red-900 mb-4">CONSECUENCIAS DOCUMENTADAS:</h3>
            <div className="space-y-3 text-left">
              {[
                'Pubertad precoz en niñas (antes de los 8 años)',
                'Problemas de fertilidad en la edad adulta',
                'Alergias alimentarias y asma persistente',
                'Déficit de atención e hiperactividad (TDAH)',
                'Alteraciones metabólicas (obesidad, diabetes tipo 2)',
                'Problemas tiroideos desde la infancia',
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="text-red-600 font-bold text-xl">⚠</span>
                  <p className="text-gray-900">{item}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-green-50 border-2 border-green-200 p-6 rounded-2xl">
            <h3 className="font-bold text-xl text-green-900 mb-3">LA BUENA NOTICIA:</h3>
            <p className="text-gray-900 text-lg">
              Reducir la exposición <strong>ahora</strong> protege su desarrollo cerebral, 
              hormonal y reproductivo. <strong>El momento de actuar es antes de que aparezcan los síntomas.</strong>
            </p>
          </div>
        </div>
      ),
    },

    // Screen 2: Qué incluye
    {
      title: 'Protocolo completo paso a paso',
      subtitle: 'Todo lo que necesitas para proteger a tu familia',
      content: (
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { icon: '📚', title: '3 horas de video-lecciones', desc: 'Explicaciones médicas claras sin alarmismo. Cada lección te dice QUÉ hacer y POR QUÉ.' },
            { icon: '✅', title: 'Protocolo 4 zonas', desc: 'Cocina • Cosmética • Agua • Entorno. Cambios priorizados de mayor a menor impacto.' },
            { icon: '📋', title: '6 descargables premium', desc: 'Checklists • Guías • Listas productos verificados. Todo listo para imprimir.' },
            { icon: '👥', title: 'El Salón (acceso de por vida)', desc: 'Comunidad privada + equipo médico. Consultas directas con pediatras y expertos.' },
            { icon: '🎓', title: 'Certificado participación', desc: 'Acredita tu formación en prevención EDCs.' },
            { icon: '♾️', title: 'Actualizaciones continuas', desc: 'Acceso a nuevas lecciones sin coste adicional.' },
          ].map((item, i) => (
            <div key={i} className="bg-white p-5 rounded-xl shadow border-2 border-gray-100">
              <div className="text-3xl mb-2">{item.icon}</div>
              <h4 className="font-bold text-gray-900 mb-2">{item.title}</h4>
              <p className="text-sm text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      ),
    },

    // Screen 3: Social Proof
    {
      title: 'Más de 1.500 familias ya están protegidas',
      subtitle: '',
      content: (
        <div className="space-y-6">
          <div className="grid md:grid-cols-1 gap-6">
            {[
              {
                text: 'En 2 semanas notamos cambios. Mi hijo duerme mejor y sus eccemas han mejorado muchísimo. No pensé que algo tan simple como cambiar los tuppers pudiera tener tanto impacto.',
                author: 'Laura M., mamá de Hugo (3 años)',
              },
              {
                text: 'Como médico, este curso me dio el conocimiento que me faltaba para asesorar a mis pacientes. Protocolo basado en evidencia, nada de alarmismo.',
                author: 'Dr. Carlos R., pediatra',
              },
              {
                text: 'El Salón es oro puro. Poder preguntar directamente a expertos cuando tengo dudas no tiene precio. Vale la pena solo por eso.',
                author: 'Ana P., embarazada de 7 meses',
              },
            ].map((testimonial, i) => (
              <div key={i} className="bg-white p-6 rounded-xl shadow border-l-4 border-[#1D8A99]">
                <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
                <p className="text-sm font-semibold text-gray-900">— {testimonial.author}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center">
            {[
              '✓ Creado por médicos certificados',
              '✓ Evidencia científica',
              '✓ 1.500+ familias',
              '✓ Garantía 14 días',
            ].map((badge, i) => (
              <div key={i} className="bg-[#1D8A99]/10 p-3 rounded-lg text-sm font-medium text-[#1D8A99]">
                {badge}
              </div>
            ))}
          </div>
        </div>
      ),
    },

    // Screen 4: FAQ
    {
      title: 'Preguntas frecuentes',
      subtitle: '',
      content: (
        <div className="space-y-4">
          {[
            {
              q: '¿Es difícil de seguir?',
              a: 'No. El protocolo está diseñado para aplicarse paso a paso. Empiezas por los cambios de mayor impacto (20% esfuerzo = 80% resultado) y avanzas a tu ritmo.',
            },
            {
              q: '¿Necesito productos caros?',
              a: 'No. La mayoría de cambios no requieren comprar nada nuevo. Se trata de usar lo que ya tienes de forma más segura. Cuando sí hay que comprar, te damos opciones para todos los presupuestos.',
            },
            {
              q: '¿Tengo que hacerlo todo ya?',
              a: 'Para nada. Perfección no es el objetivo. Reducción sí. Familias que aplican solo 5-6 cambios clave ya reducen su exposición más del 40%.',
            },
            {
              q: '¿Funciona si mi hijo ya tiene síntomas?',
              a: 'Sí. Reducir exposición ayuda al cuerpo a recuperarse. Muchas familias reportan mejora en alergias, eccemas, sueño y concentración en semanas.',
            },
            {
              q: '¿Cuánto tiempo tengo acceso?',
              a: 'De por vida. Pagas una vez, accedes siempre. Incluyendo El Salón y todas las actualizaciones.',
            },
          ].map((faq, i) => (
            <div key={i} className="bg-white p-5 rounded-xl shadow">
              <p className="font-bold text-gray-900 mb-2">❓ {faq.q}</p>
              <p className="text-gray-700">{faq.a}</p>
            </div>
          ))}
        </div>
      ),
    },

    // Screen 5: Final CTA con descuento 30%
    {
      title: 'Accede ahora con 30% de descuento',
      subtitle: `Solo para quienes completen el test. Válido ${hours}h ${minutes}min`,
      content: (
        <div className="max-w-xl mx-auto">
          <div className="bg-gradient-to-br from-white to-gray-50 border-4 border-[#1D8A99] rounded-2xl p-8 shadow-2xl">
            <div className="bg-red-500 text-white px-4 py-2 rounded-lg inline-block mb-4 font-bold">
              🔥 DESCUENTO 30% - SOLO {hours}H {minutes}MIN
            </div>

            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              PROTOCOLO COMPLETO DISRUPTORES
            </h3>

            <div className="space-y-3 mb-6">
              {[
                '✓ 3h video-lecciones',
                '✓ Protocolo 4 zonas',
                '✓ 6 descargables premium',
                '✓ Acceso de por vida El Salón',
                '✓ Actualizaciones continuas',
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="text-green-600 font-bold text-xl">✓</span>
                  <span className="text-gray-900 font-medium">{item}</span>
                </div>
              ))}
            </div>

            <div className="text-center mb-6">
              <p className="text-gray-500 line-through text-2xl mb-1">{PRECIO_NORMAL.toFixed(2)}€</p>
              <p className="text-5xl font-bold text-[#F45B69] mb-2">{PRECIO_DESCUENTO.toFixed(2)}€</p>
              <p className="text-green-600 font-bold">Ahorras {(PRECIO_NORMAL - PRECIO_DESCUENTO).toFixed(2)}€ (30%)</p>
              <p className="text-gray-600 mt-2">Pago único • Acceso de por vida</p>
            </div>

            <div className="space-y-2 text-center text-sm text-gray-700 mb-6">
              <p className="flex items-center justify-center gap-2">
                <span className="text-green-600">✅</span> Garantía 14 días devolución total
              </p>
              <p className="flex items-center justify-center gap-2">
                <span className="text-orange-600">⏰</span> Descuento válido {hours}h {minutes}min
              </p>
            </div>

            <a
              href={COURSE_URL}
              className="block w-full bg-[#F45B69] text-white text-center py-5 rounded-xl font-bold text-xl hover:bg-[#F45B69]/90 shadow-xl transition-all transform hover:scale-105"
            >
              ACCEDER CON 30% DESCUENTO
            </a>
          </div>

          <p className="text-center text-gray-600 mt-6">
            Protege a tu familia ahora. El precio vuelve a {PRECIO_NORMAL.toFixed(2)}€ en {hours}h {minutes}min.
          </p>
        </div>
      ),
    },
  ];

  const currentScreenData = screens[currentScreen];

  const handleNext = () => {
    if (currentScreen < screens.length - 1) {
      setCurrentScreen(currentScreen + 1);
    } else {
      window.location.href = COURSE_URL;
    }
  };

  const handlePrev = () => {
    if (currentScreen > 0) {
      setCurrentScreen(currentScreen - 1);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <Image 
            src="/logo-mds.png" 
            alt="Medicina de Salón" 
            width={60} 
            height={60}
            className="mx-auto mb-4 bg-white rounded-full p-2"
          />
        </div>

        <div className="flex justify-center gap-2 mb-8">
          {screens.map((_, i) => (
            <div
              key={i}
              className={`h-2 rounded-full transition-all ${
                i === currentScreen
                  ? 'w-8 bg-[#1D8A99]'
                  : 'w-2 bg-gray-300'
              }`}
            />
          ))}
        </div>

        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 text-center">
            {currentScreenData.title}
          </h1>
          {currentScreenData.subtitle && (
            <p className="text-xl text-gray-600 mb-8 text-center">
              {currentScreenData.subtitle}
            </p>
          )}
          
          <div className="mt-8">
            {currentScreenData.content}
          </div>
        </div>

        <div className="flex gap-4 justify-between items-center">
          <button
            onClick={handlePrev}
            disabled={currentScreen === 0}
            className="px-6 py-3 text-gray-700 font-medium rounded-xl hover:bg-gray-100 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            ← Atrás
          </button>

          <a
            href={COURSE_URL}
            className="px-8 py-4 bg-[#F45B69] text-white font-bold rounded-xl hover:bg-[#F45B69]/90 shadow-lg transition-all"
          >
            Acceder al Curso
          </a>

          <button
            onClick={handleNext}
            className="px-6 py-3 bg-[#1D8A99] text-white font-medium rounded-xl hover:bg-[#1D8A99]/90 transition-colors"
          >
            {currentScreen === screens.length - 1 ? 'Ir al Curso →' : 'Siguiente →'}
          </button>
        </div>
      </div>
    </div>
  );
}
