'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function CalculandoPage() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push('/resultado');
    }, 3000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-0">
      <div className="w-full h-screen relative">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/screens/calculando.mp4" type="video/mp4" />
        </video>
      </div>
    </div>
  );
}
