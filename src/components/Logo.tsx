import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showTagline?: boolean;
  variant?: 'dark' | 'light' | 'gold';
  className?: string;
  onClick?: () => void;
}

export const Logo: React.FC<LogoProps> = ({
  size = 'md',
  showTagline = false,
  variant = 'light',
  className = '',
  onClick
}) => {
  const iconSizeClasses = {
    sm: 'w-7 h-7 text-sm',
    md: 'w-8 h-8 text-base',
    lg: 'w-10 h-10 text-lg',
    xl: 'w-14 h-14 text-2xl'
  };

  const textClasses = {
    sm: 'text-base tracking-[0.2em]',
    md: 'text-xl tracking-[0.22em]',
    lg: 'text-2xl tracking-[0.25em]',
    xl: 'text-3xl tracking-[0.28em]'
  };

  const taglineClasses = {
    sm: 'text-[8px] tracking-[0.3em]',
    md: 'text-[9px] tracking-[0.35em]',
    lg: 'text-[10px] tracking-[0.4em]',
    xl: 'text-xs tracking-[0.4em]'
  };

  const textColor = variant === 'dark' 
    ? 'text-zinc-950' 
    : variant === 'gold' 
      ? 'text-[#D4AF37]' 
      : 'text-white';

  const subtextColor = variant === 'dark' 
    ? 'text-zinc-500' 
    : variant === 'gold' 
      ? 'text-[#D4AF37]/80' 
      : 'text-white/50';

  return (
    <div
      id="zelvora-brand-logo"
      onClick={onClick}
      className={`flex items-center gap-3 select-none ${onClick ? 'cursor-pointer' : ''} ${className}`}
    >
      {/* Luxury Geometric 'Z' Diamond Emblem */}
      <div className="relative flex items-center justify-center shrink-0">
        <div className={`${iconSizeClasses[size]} bg-gradient-to-br from-[#F5D061] via-[#D4AF37] to-[#AA771C] flex items-center justify-center rounded-sm rotate-45 shadow-lg shadow-[#D4AF37]/20 border border-[#FFF5C2]/40`}>
          <span className="text-black font-black -rotate-45 font-display select-none">
            Z
          </span>
        </div>
      </div>

      {/* Brand Typography */}
      <div className="flex flex-col">
        <span
          className={`font-display font-bold uppercase transition-colors leading-none ${textClasses[size]} ${textColor}`}
          style={{ fontFamily: "'Montserrat', 'Cinzel', 'Plus Jakarta Sans', sans-serif" }}
        >
          ZELVORA
        </span>
        {showTagline && (
          <span className={`font-sans uppercase font-medium mt-1 text-[#D4AF37] transition-colors ${taglineClasses[size]} ${subtextColor}`}>
            Discover More. Live Better.
          </span>
        )}
      </div>
    </div>
  );
};
