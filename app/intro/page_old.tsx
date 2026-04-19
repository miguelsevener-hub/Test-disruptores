'use client';

import { useRouter } from 'next/navigation';

export default function IntroPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-0 relative">
      <div className="w-full h-screen relative">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/screens/intro.mp4" type="video/mp4" />
        </video>
        
        {/* Botón VISIBLE superpuesto */}
        <div className="absolute bottom-24 left-1/2 -translate-x-1/2 w-full px-4 flex justify-center z-10">
          <button
            onClick={() => router.push('/test')}
            className="bg-[#F4A261] text-black px-10 py-5 rounded-2xl font-bold text-xl shadow-2xl flex items-center gap-3 hover:bg-[#F4A261]/90 transition-all hover:scale-105"
          >
            <span>Comenzar Test</span>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
