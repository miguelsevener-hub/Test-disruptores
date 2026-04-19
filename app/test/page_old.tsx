'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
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
      familia: 'Sección 1: Tu Familia',
      cocina: 'Sección 2: Cocina',
      cosmetica: 'Sección 3: Cosmética y Limpieza',
      agua: 'Sección 4: Agua y Entorno',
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
  };

  // Auto-advance cuando seleccionan (excepto multi-select)
  useEffect(() => {
    if (currentAnswer?.value && !currentQuestion.multiSelect) {
      const timer = setTimeout(() => {
        handleNext();
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [currentAnswer]);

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

  if (showMicroFeedback && currentSection in microFeedbacks) {
    const screenImages: Record<string, string> = {
      familia: '/screens/cocina.png',
      cocina: '/screens/cosmetica.png',
      cosmetica: '/screens/agua.png',
    };
    
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-0 relative">
        <div className="w-full h-screen relative">
          <Image
            src={screenImages[currentSection] || '/screens/cocina.png'}
            alt="Información"
            fill
            className="object-cover"
            priority
          />
          
          <div className="absolute bottom-24 left-1/2 -translate-x-1/2 w-[85%] max-w-md">
            <button
              onClick={handleMicroFeedbackContinue}
              className="w-full bg-[#F4B942] text-black py-4 px-8 rounded-2xl font-bold text-lg shadow-xl flex items-center justify-center gap-3 hover:bg-[#F4B942]/90 transition-all animate-pulse"
            >
              <span>Continuar</span>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    );
  }

  const canProceed = currentAnswer?.value && 
    (!Array.isArray(currentAnswer.value) || currentAnswer.value.length > 0);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-4">
        <ProgressBar 
          current={currentIndex + 1} 
          total={questions.length}
          section={getSectionName(currentQuestion.section)}
        />

        <div className="mb-6">
          <QuestionCard
            question={currentQuestion}
            selectedValue={currentAnswer?.value || (currentQuestion.multiSelect ? [] : '')}
            onSelect={handleAnswer}
          />
        </div>

        <div className="flex justify-between max-w-2xl mx-auto">
          <button
            onClick={handleBack}
            disabled={currentIndex === 0}
            className="px-6 py-3 text-gray-700 font-medium rounded-xl hover:bg-gray-100 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            ← Atrás
          </button>
          
          {currentQuestion.multiSelect && (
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
          )}
        </div>
      </div>
    </div>
  );
}
