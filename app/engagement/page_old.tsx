'use client';

import { useState } from 'react';
import Image from 'next/image';

const COURSE_URL = 'https://www.medicinadesalon.com/products/courses/Disruptores';
const ORIGINAL_PRICE = 69.90;
const DISCOUNT_PRICE = 48.93; // 30% descuento

export default function EngagementPage() {
  const [currentScreen, setCurrentScreen] = useState(0);

  const screens = [
    // Screen 1: IMPACTO - Consecuencias reales
    {
      title: 'Esto es lo que está en juego',
      subtitle: 'Los disruptores endocrinos no son teoría. Son la causa oculta detrás de:',
      content: (
        <div className="space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { icon: '🧠', title: 'Problemas de concentración y TDAH', desc: 'Estudios vinculan EDCs con déficit atención en niños' },
              { icon: '😴', title: 'Trastornos del sueño infantil', desc: 'Alteración de ritmos circadianos y melatonina' },
              { icon: '🤒', title: 'Alergias y eccemas crónicos', desc: 'Sistema inmune hiperreactivo por exposición química' },
              { icon: '⚖️', title: 'Obesidad infantil temprana', desc: 'Alteración metabolismo y regulación apetito' },
              { icon: '🩺', title: 'Pubertad precoz', desc: 'Niñas menstruando a los 8-9 años no es normal' },
              { icon: '🧬', title: 'Problemas de fertilidad futura', desc: 'Daño reproductivo que tu hijo heredará' },
            ].map((item, i) => (
              <div key={i} className="bg-white p-5 rounded-xl shadow border-l-4 border-red-500">
                <div className="text-3xl mb-2">{item.icon}</div>
                <h4 className="font-bold text-gray-900 mb-2">{item.title}</h4>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
          
          <div className="bg-red-50 border-2 border-red-200 p-6 rounded-xl">
            <p className="text-lg font-bold text-red-900 mb-2">
              📊 Dato: El 95% de los niños tienen EDCs detectables en sangre
            </p>
            <p className="text-gray-700">
              No es si tu hijo está expuesto. Es CUÁNTO. Y cuánto tiempo más vas a esperar para reducirlo.
            </p>
          </div>
        </div>
      ),
    },

    // Screen 2: SOLUCIÓN - Qué incluye
    {
      title: 'El protocolo que 1.500 familias ya usan',
      subtitle: 'No necesitas ser científico. Solo seguir un plan probado paso a paso.',
      content: (
        <div className="grid md:grid-cols-2 gap-4">
          {[
            { icon: '🎯', title: 'Módulo 1: Prioridades', desc: '20% de cambios = 80% reducción. Empiezas por lo que más importa.' },
            { icon: '🍳', title: 'Módulo 2: Cocina Segura', desc: 'Adiós plástico+calor. Hola recipientes que no envenenan tu comida.' },
            { icon: '🧴', title: 'Módulo 3: Cosmética Limpia', desc: 'Lista negra ingredientes. Marcas verificadas. Adiós "Fragrance".' },
            { icon: '💧', title: 'Módulo 4: Agua y Entorno', desc: 'Botellas, textiles, polvo. Los detalles que suman.' },
            { icon: '✅', title: 'Checklists descargables', desc: 'Imprímelas. Pégalas en tu nevera. Márcalas una a una.' },
            { icon: '👥', title: 'El Salón - Comunidad', desc: 'Acceso de por vida. Consultas directas con pediatras y expertos.' },
          ].map((item, i) => (
            <div key={i} className="bg-white p-5 rounded-xl shadow border-2 border-[#1D8A99]/20 hover:border-[#1D8A99] transition-all">
              <div className="text-3xl mb-2">{item.icon}</div>
              <h4 className="font-bold text-gray-900 mb-2">{item.title}</h4>
              <p className="text-sm text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      ),
    },

    // Screen 3: URGENCIA - Por qué ahora
    {
      title: 'Cada día que pasa importa',
      subtitle: '',
      content: (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-orange-50 to-red-50 p-8 rounded-2xl border-2 border-orange-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              ⚠️ Los primeros 1.000 días son CRÍTICOS
            </h3>
            <p className="text-lg text-gray-700 mb-4">
              Desde la concepción hasta los 2 años, el cerebro y sistema endocrino de tu hijo se está formando. 
              La exposición en esta ventana determina su salud para toda la vida.
            </p>
            <p className="text-lg font-bold text-red-700">
              No puedes recuperar este tiempo. Pero SÍ puedes protegerlo ahora.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-white p-6 rounded-xl shadow text-center">
              <div className="text-4xl mb-3">📅</div>
              <p className="font-bold text-2xl text-[#1D8A99] mb-2">30 días</p>
              <p className="text-sm text-gray-600">Tiempo para ver mejoras en eccemas, sueño y concentración</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow text-center">
              <div className="text-4xl mb-3">📉</div>
              <p className="font-bold text-2xl text-[#1D8A99] mb-2">-60%</p>
              <p className="text-sm text-gray-600">Reducción media de exposición siguiendo el protocolo</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow text-center">
              <div className="text-4xl mb-3">♾️</div>
              <p className="font-bold text-2xl text-[#1D8A99] mb-2">De por vida</p>
              <p className="text-sm text-gray-600">Acceso al curso, comunidad y actualizaciones</p>
            </div>
          </div>

          <div className="bg-[#F45B69]/10 border-2 border-[#F45B69] p-6 rounded-xl text-center">
            <p className="text-lg font-bold text-gray-900 mb-2">🎁 DESCUENTO EXCLUSIVO TEST: 30% OFF</p>
            <p className="text-sm text-gray-600">Solo válido 48h desde que completaste el test. No volverás a verlo.</p>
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
              q: '¿Es complicado de seguir?',
              a: 'No. Empiezas por 5-6 cambios clave que ya reducen tu exposición un 40%. Lo difícil sería NO hacer nada sabiendo lo que sabes ahora.',
            },
            {
              q: '¿Necesito productos caros?',
              a: 'La mayoría de cambios son GRATIS (dejar de calentar en plástico, lavar ropa nueva). Cuando hay que comprar, hay opciones para todos los presupuestos.',
            },
            {
              q: '¿Ya es tarde si mi hijo tiene 5 años?',
              a: 'NUNCA es tarde. Reducir exposición ayuda al cuerpo a recuperarse. Familias reportan mejoras en semanas, independientemente de la edad.',
            },
            {
              q: '¿Funciona si mi hijo ya tiene alergias/eccemas/TDAH?',
              a: 'Precisamente para eso es. Reducir la carga tóxica permite al sistema inmune y nervioso recuperarse. No sustituye tratamiento médico, pero es el complemento que falta.',
            },
            {
              q: '¿Cuánto dura el acceso?',
              a: 'DE POR VIDA. Pagas una vez (con 30% descuento ahora), accedes siempre. Incluyendo actualizaciones y El Salón.',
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

    // Screen 5: PRICING + GARANTÍA
    {
      title: 'Protege a tu familia hoy',
      subtitle: '',
      content: (
        <div className="max-w-xl mx-auto space-y-6">
          <div className="bg-gradient-to-br from-white to-gray-50 border-4 border-[#1D8A99] rounded-2xl p-8 shadow-2xl">
            <div className="bg-[#F45B69] text-white px-4 py-2 rounded-lg inline-block mb-4">
              🎁 DESCUENTO TEST: -30%
            </div>
            
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              PROTOCOLO COMPLETO DISRUPTORES
            </h3>

            <div className="space-y-2 mb-6 text-left">
              {[
                'Módulo 1: Prioridades (qué hacer primero)',
                'Módulo 2: Cocina Segura',
                'Módulo 3: Cosmética Limpia',
                'Módulo 4: Agua y Entorno',
                'Checklists descargables',
                'Acceso DE POR VIDA El Salón',
                'Todas las actualizaciones futuras',
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="text-green-600 font-bold text-xl">✓</span>
                  <span className="text-gray-900">{item}</span>
                </div>
              ))}
            </div>

            <div className="text-center mb-6">
              <p className="text-gray-500 line-through text-xl mb-1">{ORIGINAL_PRICE.toFixed(2)}€</p>
              <p className="text-5xl font-bold text-[#F45B69] mb-2">{DISCOUNT_PRICE.toFixed(2)}€</p>
              <p className="text-gray-600 font-semibold">Pago único • Acceso de por vida</p>
            </div>

            <div className="bg-green-50 border-2 border-green-200 p-4 rounded-xl mb-6">
              <p className="text-green-900 font-bold mb-2">✅ GARANTÍA TOTAL 14 DÍAS</p>
              <p className="text-sm text-gray-700">
                Si en 2 semanas no ves el valor, te devolvemos el 100%. Sin preguntas. Sin letra pequeña.
              </p>
            </div>

            <a
              href={COURSE_URL}
              className="block w-full bg-[#F45B69] text-white text-center py-5 rounded-xl font-bold text-xl hover:bg-[#F45B69]/90 shadow-xl transition-all transform hover:scale-105"
            >
              ACCEDER AHORA (30% OFF)
            </a>
          </div>

          <div className="space-y-2 text-center text-sm text-gray-700">
            <p className="flex items-center justify-center gap-2">
              <span className="text-red-600 text-lg">⏰</span> 
              Descuento válido solo 48h desde tu test
            </p>
            <p className="flex items-center justify-center gap-2">
              <span className="text-green-600 text-lg">🔒</span> 
              Pago seguro • Garantía 14 días
            </p>
            <p className="flex items-center justify-center gap-2">
              <span className="text-[#1D8A99] text-lg">♾️</span> 
              Acceso de por vida incluido
            </p>
          </div>

          <p className="text-center text-gray-600 text-lg font-medium">
            Más de 1.500 familias ya están protegidas. <br/>
            <span className="text-[#F45B69] font-bold">Tu hijo no puede esperar más.</span>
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
        <div className="text-center mb-6">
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
            Acceder al Curso (-30%)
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
