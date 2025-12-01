import React from 'react';

interface PixelCardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'wood' | 'paper' | 'dialog';
}

export const PixelCard: React.FC<PixelCardProps> = ({ children, className = '', variant = 'paper' }) => {
  let bgClass = '';
  let borderClass = '';

  switch (variant) {
    case 'wood':
      bgClass = 'bg-wood';
      borderClass = 'border-wood-darker';
      break;
    case 'dialog':
      bgClass = 'bg-blue-800 text-white';
      borderClass = 'border-white';
      break;
    case 'paper':
    default:
      bgClass = 'bg-paper';
      borderClass = 'border-wood-darker';
      break;
  }

  return (
    <div className={`relative ${bgClass} border-4 ${borderClass} shadow-pixel p-6 ${className}`}>
      {/* Corner Decorations */}
      <div className="absolute -top-1 -left-1 w-2 h-2 bg-transparent border-t-4 border-l-4 border-inherit pointer-events-none" />
      <div className="absolute -top-1 -right-1 w-2 h-2 bg-transparent border-t-4 border-r-4 border-inherit pointer-events-none" />
      <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-transparent border-b-4 border-l-4 border-inherit pointer-events-none" />
      <div className="absolute -bottom-1 -right-1 w-2 h-2 bg-transparent border-b-4 border-r-4 border-inherit pointer-events-none" />
      
      {children}
    </div>
  );
};