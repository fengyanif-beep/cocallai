import React from 'react';

export const CtaButton: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <button className={`bg-white text-black font-bold py-4 px-8 rounded-full transition-all transform hover:scale-105 hover:bg-gray-200 text-lg hover:shadow-xl hover:shadow-white/10 ${className}`}>
    {children}
  </button>
);