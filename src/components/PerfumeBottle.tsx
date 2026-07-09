import React from 'react';

interface PerfumeBottleProps {
  name: string;
  notes?: string[];
  index?: number;
  image?: string;
}

export const PerfumeBottle: React.FC<PerfumeBottleProps> = ({ name, image }) => {
  // Extract just the fragrance name
  const displayName = name.replace(/Inspired By /i, '');

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden">
      {/* Background Image of a real perfume bottle */}
      <img 
        src={image || "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=800"} 
        alt={displayName}
        className="absolute inset-0 w-full h-full object-cover scale-110"
      />
      
      {/* Overlay to darken slightly if needed, or just keep it natural */}
      <div className="absolute inset-0 bg-black/5 mix-blend-multiply"></div>
    </div>
  );
};
