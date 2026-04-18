'use client';

import { useState } from 'react';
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

  const handleNext = () => {
    if (!currentAnswer?.value || 
        (Array.isArray(currentAnswer.value) && currentAnswer.value.length === 0)) {
      return;
    }

    // Check if we're transitioning sections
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
      // Test complete - go to email gate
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
    const feedback = microFeedbacks[currentSection as keyof typeof microFeedbacks];
    
    return (
      <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 flex items-center justify-center p-4">
        <div className="max-w-2xl w-full text-center">
          <div className="mb-8">
            <div className="w-20 h-20 bg-[#1D8A99]/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-[#1D8A99]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {feedback.title}
            </h2>
            <p className="text-xl text-gray-700">
              {feedback.message}
            </p>
          </div>
          
          <button
            onClick={handleMicroFeedbackContinue}
            className="bg-[#1D8A99] text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-[#1D8A99]/90 transition-colors"
          >
            Continuar
          </button>
        </div>
      </div>
    );
  }

  const canProceed = currentAnswer?.value && 
    (!Array.isArray(currentAnswer.value) || currentAnswer.value.length > 0);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 text-center">
          <Image 
            src="/logo-mds.png" 
            alt="Medicina de Salón" 
            width={80} 
            height={80}
            className="mx-auto mb-4"
          />
          <h1 className="text-2xl font-bold text-gray-900">
            Test de Exposición a Disruptores Endocrinos
          </h1>
        </div>

        {/* Progress */}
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

        {/* Navigation */}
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
      </div>
    </div>
  );
}
