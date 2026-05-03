import React from 'react';
import { cn } from '@/lib/utils';

export default function LogoBrand({ className, imgClassName, containerClassName }) {
  return (
    <div className={cn("relative flex items-center justify-center", containerClassName, className)}>
      {/* Glow background sutíl */}
      <div className="absolute inset-0 bg-logo-gradient rounded-xl blur-2xl" />
      
      {/* Logo con borde y shadow */}
      <img 
        src="/images/logoviorels.jpg" 
        alt="Viorels Motors"
        className={cn(
          "relative rounded-xl border border-red-500 border-opacity-30 shadow-logo-glow hover:shadow-logo-glow-lg transition-all duration-300 brightness-110",
          imgClassName
        )}
      />
    </div>
  );
}
