'use client';

interface ProgressBarProps {
  current: number;
  total: number;
  section?: string;
}

export default function ProgressBar({ current, total, section }: ProgressBarProps) {
  const progress = (current / total) * 100;
  
  return (
    <div className="w-full mb-8">
      {section && (
        <div className="text-sm text-gray-600 mb-2 font-medium">
          {section}
        </div>
      )}
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className="bg-[#1D8A99] h-2 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="text-xs text-gray-500 mt-2 text-right">
        {current} de {total}
      </div>
    </div>
  );
}
