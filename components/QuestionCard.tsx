'use client';

import { Question, Option } from '@/types/test';

interface QuestionCardProps {
  question: Question;
  selectedValue: string | string[];
  onSelect: (value: string | string[]) => void;
}

export default function QuestionCard({ question, selectedValue, onSelect }: QuestionCardProps) {
  const handleSelect = (value: string) => {
    if (question.multiSelect) {
      const current = Array.isArray(selectedValue) ? selectedValue : [];
      if (current.includes(value)) {
        onSelect(current.filter(v => v !== value));
      } else {
        onSelect([...current, value]);
      }
    } else {
      onSelect(value);
    }
  };

  const isSelected = (value: string) => {
    if (Array.isArray(selectedValue)) {
      return selectedValue.includes(value);
    }
    return selectedValue === value;
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 leading-tight">
        {question.text}
      </h2>
      
      {question.multiSelect && (
        <p className="text-sm text-gray-600 mb-4 italic">
          Puedes seleccionar varias opciones
        </p>
      )}

      <div className="space-y-3">
        {question.options.map((option) => (
          <button
            key={option.value}
            onClick={() => handleSelect(option.value)}
            className={`
              w-full p-4 text-left rounded-xl border-2 transition-all duration-200
              ${isSelected(option.value)
                ? 'border-[#1D8A99] bg-[#1D8A99]/5 shadow-md'
                : 'border-gray-200 hover:border-[#1D8A99]/50 hover:bg-gray-50'
              }
            `}
          >
            <div className="flex items-center gap-3">
              <div className={`
                w-5 h-5 rounded-full border-2 flex items-center justify-center
                ${isSelected(option.value)
                  ? 'border-[#1D8A99] bg-[#1D8A99]'
                  : 'border-gray-300'
                }
              `}>
                {isSelected(option.value) && (
                  <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 12 12">
                    <path d="M10 3L4.5 8.5L2 6" stroke="currentColor" strokeWidth="2" fill="none"/>
                  </svg>
                )}
              </div>
              <span className="text-base text-gray-900 font-medium">
                {option.text}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
