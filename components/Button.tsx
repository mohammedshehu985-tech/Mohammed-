import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ children, isLoading, className, ...props }) => {
  return (
    <button
      className={`
        relative group w-full flex items-center justify-center px-6 py-4.5
        bg-gradient-to-r from-[#D4AF37] to-[#996515]
        text-white rounded-2xl font-black text-sm tracking-[0.2em]
        hover:shadow-[0_0_25px_rgba(212,175,55,0.4)]
        active:scale-[0.97] 
        transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed
        overflow-hidden
        ${className || ''}
      `}
      disabled={isLoading}
      {...props}
    >
      {/* Shine effect on hover */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out"></div>
      
      {isLoading ? (
        <div className="flex items-center space-x-3">
          <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <span className="uppercase font-black text-xs tracking-widest">Authenticating...</span>
        </div>
      ) : (
        <span className="uppercase relative z-10">{children}</span>
      )}
    </button>
  );
};