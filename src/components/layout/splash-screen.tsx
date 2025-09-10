
'use client';

import Image from 'next/image';
import { cn } from '@/lib/utils';

export default function SplashScreen({ isVisible }: { isVisible: boolean }) {
  return (
    <div
      className={cn(
        'fixed inset-0 z-[100] flex items-center justify-center bg-background transition-opacity duration-500',
        isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
      )}
    >
      <div
        className={cn(
          'transition-transform duration-1000',
          isVisible ? 'scale-100 animate-fade-in-zoom' : 'scale-95'
        )}
      >
        <Image
          src="https://ersandar.in/img/logo/logo.png"
          alt="School Logo"
          width={150}
          height={150}
          priority
        />
      </div>
      <style jsx>{`
        @keyframes fade-in-zoom {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-fade-in-zoom {
          animation: fade-in-zoom 1s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
