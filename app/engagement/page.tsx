'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

const COURSE_URL = 'https://www.medicinadesalon.com/products/courses/Disruptores';
const PRECIO_NORMAL = 69.90;
const PRECIO_FINAL = 49.90;
const DESCUENTO_PORCENTAJE = Math.round(((PRECIO_NORMAL - PRECIO_FINAL) / PRECIO_NORMAL) * 100);

export default function EngagementPage() {
  const [currentScreen, setCurrentScreen] = useState(0);
  const [timeLeft, setTimeLeft] = useState(48 * 60 * 60);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => prev > 0 ? prev - 1 : 0);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const hours = Math.floor(timeLeft / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);

  const screens = [
    // Screen 1: CONSECUENCIAS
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
      title: 'Curso completo paso a paso',
      subtitle: 'Todo lo que necesitas para proteger a tu familia',
      content: (
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { icon: '📚', title: '3 horas con experto endocrino', desc: 'Décadas de experiencia médica condensadas. Explicaciones claras sin alarmismo.' },
            { icon: '📋', title: '10 recursos descargables', desc: 'Mapas de exposición, fichas individuales por disruptor, y lista de la compra libre de EDCs lista para usar.' },
            { icon: '✅', title: 'Plan 4 zonas priorizado', desc: 'Cocina • Cosmética • Agua • Entorno. Cambios ordenados por impacto.' },
            { icon: '👥', title: 'El Salón - Acceso de por vida', desc: 'Comunidad privada + equipo médico. Consultas directas cuando las necesites.' },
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
      title: 'Más de 1.500 familias protegidas',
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

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-center">
            {[
              '✓ Creado por médicos',
              '✓ Evidencia científica',
              '✓ 1.500+ familias',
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
              a: 'No. El curso está diseñado para aplicarse paso a paso. Empiezas por los cambios de mayor impacto (20% esfuerzo = 80% resultado) y avanzas a tu ritmo.',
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
              a: 'De por vida. Pagas una vez, accedes siempre. Incluyendo El Salón.',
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

    // Screen 5: PRICING COMPACTO Y PREMIUM
    {
      title: `Protege a tu familia ahora`,
      subtitle: `Descuento ${DESCUENTO_PORCENTAJE}% solo ${hours}h ${minutes}min`,
      content: (
        <div className="max-w-2xl mx-auto">
          <div className="bg-gradient-to-br from-white via-gray-50 to-white border-4 border-[#1D8A99] rounded-3xl p-8 shadow-2xl">
            
            {/* Badge descuento */}
            <div className="text-center mb-6">
              <span className="inline-block bg-gradient-to-r from-red-500 to-red-600 text-white px-6 py-3 rounded-full font-bold text-lg shadow-lg">
                🔥 {DESCUENTO_PORCENTAJE}% DESCUENTO · {hours}H {minutes}MIN
              </span>
            </div>

            <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">
              CURSO DISRUPTORES ENDOCRINOS
            </h3>

            {/* Grid 2 columnas */}
            <div className="grid md:grid-cols-2 gap-4 mb-8">
              {[
                '3h con experto endocrino',
                '10 recursos descargables',
                'Plan 4 zonas',
                'El Salón (de por vida)',
                'Lista de la compra libre EDCs',
                'Mapas + fichas individuales',
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="text-green-600 font-bold text-lg flex-shrink-0">✓</span>
                  <span className="text-gray-900 text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>

            {/* Precio */}
            <div className="bg-gray-50 rounded-2xl p-6 mb-6 border-2 border-gray-200">
              <div className="flex items-center justify-center gap-6">
                <div className="text-center">
                  <p className="text-gray-500 line-through text-xl">{PRECIO_NORMAL.toFixed(2)}€</p>
                  <p className="text-xs text-gray-500">Precio normal</p>
                </div>
                <div className="text-6xl font-black text-[#F45B69]">→</div>
                <div className="text-center">
                  <p className="text-5xl font-black text-[#1D8A99]">{PRECIO_FINAL.toFixed(2)}€</p>
                  <p className="text-sm font-bold text-green-600">Ahorras {(PRECIO_NORMAL - PRECIO_FINAL).toFixed(2)}€</p>
                </div>
              </div>
              <p className="text-center text-gray-600 mt-4 font-medium">Pago único · Acceso de por vida</p>
            </div>

            {/* CTA PRINCIPAL */}
            <a
              href={COURSE_URL}
              className="block w-full bg-gradient-to-r from-[#F45B69] to-[#E8495D] text-white text-center py-6 rounded-2xl font-bold text-2xl hover:shadow-2xl transition-all transform hover:scale-105 shadow-xl mb-4"
            >
              Protege a Tu Familia Ahora
            </a>

            <p className="text-center text-gray-500 text-sm">
              ⏰ Descuento válido {hours}h {minutes}min · Vuelve a {PRECIO_NORMAL.toFixed(2)}€
            </p>
          </div>
        </div>
      ),
    },
  ];

  const currentScreenData = screens[currentScreen];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-6">
          <Image 
            src="/logo-mds.png" 
            alt="Medicina de Salón" 
            width={50} 
            height={50}
            className="mx-auto bg-white rounded-full p-2"
          />
        </div>

        {/* Progress dots */}
        <div className="flex justify-center gap-2 mb-8">
          {screens.map((_, i) => (
            <div
              key={i}
              className={`h-2 rounded-full transition-all ${
                i === currentScreen ? 'w-8 bg-[#1D8A99]' : 'w-2 bg-gray-300'
              }`}
            />
          ))}
        </div>

        {/* Content */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3 text-center">
            {currentScreenData.title}
          </h1>
          {currentScreenData.subtitle && (
            <p className="text-lg text-gray-600 mb-6 text-center">
              {currentScreenData.subtitle}
            </p>
          )}
          
          <div className="mt-6">
            {currentScreenData.content}
          </div>
        </div>

        {/* Navigation - MEJORADA */}
        <div className="flex gap-3 justify-center items-center max-w-2xl mx-auto">
          {currentScreen > 0 && (
            <button
              onClick={() => setCurrentScreen(currentScreen - 1)}
              className="px-6 py-3 text-gray-600 font-medium rounded-xl hover:bg-gray-100 transition-colors"
            >
              ← Atrás
            </button>
          )}

          <a
            href={COURSE_URL}
            className="flex-1 max-w-xs text-center bg-gradient-to-r from-[#F45B69] to-[#E8495D] text-white px-8 py-4 rounded-xl font-bold text-lg hover:shadow-xl transition-all transform hover:scale-105 shadow-lg"
          >
            Protege a Tu Familia
          </a>

          {currentScreen < screens.length - 1 && (
            <button
              onClick={() => setCurrentScreen(currentScreen + 1)}
              className="px-6 py-3 bg-[#1D8A99] text-white font-medium rounded-xl hover:bg-[#1D8A99]/90 transition-all"
            >
              Siguiente →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
