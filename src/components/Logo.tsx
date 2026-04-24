import React from 'react';

interface LogoProps {
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ className = "h-16" }) => {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 400 150" className="h-full w-auto max-w-full">
        {/* Red Oval */}
        <ellipse cx="200" cy="75" rx="190" ry="65" fill="none" stroke="#dc2626" strokeWidth="12" />
        
        {/* Main Text: A Scritta */}
        <text 
          x="200" 
          y="75" 
          fontFamily="Arial, sans-serif" 
          fontWeight="bold" 
          fontSize="56" 
          fill="#1d4ed8" 
          textAnchor="middle"
          fontStyle="italic"
        >
          A Scritta
        </text>
        
        {/* Subtitle Line */}
        <line x1="80" y1="90" x2="320" y2="90" stroke="#0ea5e9" strokeWidth="3" />
        
        {/* Subtitle Text */}
        <text 
          x="200" 
          y="115" 
          fontFamily="Arial, sans-serif" 
          fontSize="20" 
          fill="#1e3a8a" 
          textAnchor="middle"
        >
          Papelaria &amp; Informática
        </text>
      </svg>
    </div>
  );
};
