'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { questions, microFeedbacks } from '@/data/questions';
import { Answer } from '@/types/test';
import QuestionCard from '@/components/QuestionCard';
import ProgressBar from '@/components/ProgressBar';
import { generateTestResult } from '@/utils/scoring';

export default function TestPage() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [showMicroFeedback, setShowMicroFeedback] = useState(false);
  const [currentSection, setCurrentSection] = useState<string>('');

  const currentQuestion = questions[currentIndex];
  const currentAnswer = answers.find(a => a.questionId === currentQuestion.id);

  const getSectionName = (section: string) => {
    const names: Record<string, string> = {
      familia: 'Tu Familia',
      cocina: 'Cocina',
      cosmetica: 'Cosmética e Higiene',
      agua: 'Agua y Entorno',
    };
    return names[section] || '';
  };

  const handleAnswer = (value: string | string[]) => {
    const newAnswers = answers.filter(a => a.questionId !== currentQuestion.id);
    newAnswers.push({
      questionId: currentQuestion.id,
      value,
    });
    setAnswers(newAnswers);

    // Si no es multi-select, avanzar automáticamente SIN delay
    if (!currentQuestion.multiSelect) {
      // Avanzar directamente sin setTimeout
      const nextIndex = currentIndex + 1;
      if (nextIndex < questions.length) {
        const currentSec = currentQuestion.section;
        const nextSec = questions[nextIndex].section;

        if (currentSec !== nextSec && currentSec in microFeedbacks) {
          setCurrentSection(currentSec);
          setShowMicroFeedback(true);
        } else {
          setCurrentIndex(nextIndex);
        }
      } else {
        const result = generateTestResult(newAnswers);
        sessionStorage.setItem('testResult', JSON.stringify(result));
        sessionStorage.setItem('testAnswers', JSON.stringify(newAnswers));
        router.push('/email');
      }
    }
  };

  const handleNext = () => {
    if (!currentAnswer?.value || 
        (Array.isArray(currentAnswer.value) && currentAnswer.value.length === 0)) {
      return;
    }

    const nextIndex = currentIndex + 1;
    if (nextIndex < questions.length) {
      const currentSec = currentQuestion.section;
      const nextSec = questions[nextIndex].section;

      if (currentSec !== nextSec && currentSec in microFeedbacks) {
        setCurrentSection(currentSec);
        setShowMicroFeedback(true);
      } else {
        setCurrentIndex(nextIndex);
      }
    } else {
      const result = generateTestResult(answers);
      sessionStorage.setItem('testResult', JSON.stringify(result));
      sessionStorage.setItem('testAnswers', JSON.stringify(answers));
      router.push('/email');
    }
  };

  const handleMicroFeedbackContinue = () => {
    setShowMicroFeedback(false);
    setCurrentIndex(currentIndex + 1);
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  // Mapeo correcto de pantallas
  if (showMicroFeedback && currentSection in microFeedbacks) {
    const screenVideos: Record<string, string> = {
      familia: '/screens/cocina.mp4',      // Después de familia → pantalla cocina
      cocina: '/screens/cosmetica.mp4',    // Después de cocina → pantalla cosmética  
      cosmetica: '/screens/agua.mp4',      // Después de cosmética → pantalla agua
    };
    
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-0 relative">
        <div className="w-full h-screen relative">
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src={screenVideos[currentSection] || '/screens/cocina.mp4'} type="video/mp4" />
          </video>
          
          {/* Botón INVISIBLE sobre tu recuadro amarillo */}
          <button
            onClick={handleMicroFeedbackContinue}
            className="absolute bottom-20 left-1/2 -translate-x-1/2 w-[80%] max-w-md h-24 opacity-0 hover:opacity-5 transition-opacity cursor-pointer z-10"
            aria-label="Continuar"
          />
        </div>
      </div>
    );
  }

  const canProceed = currentAnswer?.value && 
    (!Array.isArray(currentAnswer.value) || currentAnswer.value.length > 0);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-6">
        {/* Solo Progress Bar */}
        <ProgressBar 
          current={currentIndex + 1} 
          total={questions.length}
          section={getSectionName(currentQuestion.section)}
        />

        {/* Question */}
        <div className="mb-8">
          <QuestionCard
            question={currentQuestion}
            selectedValue={currentAnswer?.value || (currentQuestion.multiSelect ? [] : '')}
            onSelect={handleAnswer}
          />
        </div>

        {/* Navigation - solo para multi-select */}
        {currentQuestion.multiSelect && (
          <div className="flex gap-4 justify-between max-w-2xl mx-auto">
            <button
              onClick={handleBack}
              disabled={currentIndex === 0}
              className="px-6 py-3 text-gray-700 font-medium rounded-xl hover:bg-gray-100 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              ← Atrás
            </button>
            
            <button
              onClick={handleNext}
              disabled={!canProceed}
              className={`
                px-8 py-3 rounded-xl font-semibold transition-all
                ${canProceed
                  ? 'bg-[#F45B69] text-white hover:bg-[#F45B69]/90 shadow-lg'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }
              `}
            >
              {currentIndex === questions.length - 1 ? 'Ver Resultados' : 'Siguiente →'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
