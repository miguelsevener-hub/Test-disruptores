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
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/screens/intro.mp4" type="video/mp4" />
        </video>
        
        {/* Botón INVISIBLE sobre tu recuadro amarillo */}
        <button
          onClick={() => router.push('/test')}
          className="absolute bottom-20 left-1/2 -translate-x-1/2 w-[80%] max-w-md h-24 opacity-0 hover:opacity-5 transition-opacity cursor-pointer"
          aria-label="Comenzar test"
        />
      </div>
    </div>
  );
}
